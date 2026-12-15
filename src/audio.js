export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.radioOn = false;
    this.inCar = false;
    this.radioVolume = 0.35;
    this.radioInterval = null;
    this.radioStep = 0;
    this.footstepTimer = 0;

    this.boostBuffers = {};
    this.loadingUrls = {};
    this.activeBoostSource = null;
    this.activeBoostGain = null;
    this.wasBoosting = false;
    this.currentProfile = null;
  }

  init() {
    if (this.ready) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.45;
    this.master.connect(this.ctx.destination);

    this.radioGain = this.ctx.createGain();
    this.radioGain.gain.value = this.radioVolume;
    this.radioGain.connect(this.master);

    // 1. Engine Oscillators
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 140;
    this.engineFilter.Q.value = 0.7;

    this.oscCore = this.ctx.createOscillator();
    this.oscCore.type = 'sine';
    this.oscCore.frequency.value = 45;

    this.oscHarmonic = this.ctx.createOscillator();
    this.oscHarmonic.type = 'triangle';
    this.oscHarmonic.frequency.value = 90;

    this.oscCore.connect(this.engineFilter);
    this.oscHarmonic.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.master);
    this.oscCore.start();
    this.oscHarmonic.start();

    // Shared White Noise Buffer
    const bufferSize = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    // 2. Synthesized Unique Per-Vehicle Nitro / Boost Layer
    this.nitroOsc = this.ctx.createOscillator();
    this.nitroOsc.type = 'triangle';
    this.nitroOsc.frequency.value = 95;

    this.nitroSubOsc = this.ctx.createOscillator();
    this.nitroSubOsc.type = 'sine';
    this.nitroSubOsc.frequency.value = 190;

    this.nitroLfo = this.ctx.createOscillator();
    this.nitroLfo.type = 'sine';
    this.nitroLfo.frequency.value = 8;
    this.nitroLfoGain = this.ctx.createGain();
    this.nitroLfoGain.gain.value = 0;
    this.nitroLfo.connect(this.nitroLfoGain);
    this.nitroLfoGain.connect(this.nitroOsc.frequency);

    this.nitroFilter = this.ctx.createBiquadFilter();
    this.nitroFilter.type = 'lowpass';
    this.nitroFilter.frequency.value = 320;
    this.nitroFilter.Q.value = 1.0;

    this.nitroGain = this.ctx.createGain();
    this.nitroGain.gain.value = 0;

    this.nitroOsc.connect(this.nitroFilter);
    this.nitroSubOsc.connect(this.nitroFilter);
    this.nitroFilter.connect(this.nitroGain);
    this.nitroGain.connect(this.master);
    this.nitroOsc.start();
    this.nitroSubOsc.start();
    this.nitroLfo.start();

    this.nitroNoise = this.ctx.createBufferSource();
    this.nitroNoise.buffer = this.noiseBuffer;
    this.nitroNoise.loop = true;
    this.nitroNoiseFilter = this.ctx.createBiquadFilter();
    this.nitroNoiseFilter.type = 'bandpass';
    this.nitroNoiseFilter.frequency.value = 500;
    this.nitroNoiseFilter.Q.value = 1.1;
    this.nitroNoiseGain = this.ctx.createGain();
    this.nitroNoiseGain.gain.value = 0;
    this.nitroNoise.connect(this.nitroNoiseFilter);
    this.nitroNoiseFilter.connect(this.nitroNoiseGain);
    this.nitroNoiseGain.connect(this.master);
    this.nitroNoise.start();

    // 3. Drift Screech
    this.screechNode = this.ctx.createBufferSource();
    this.screechNode.buffer = this.noiseBuffer;
    this.screechNode.loop = true;
    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.value = 800;
    this.screechFilter.Q.value = 4;
    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;
    this.screechNode.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.master);
    this.screechNode.start();

    // 4. Jet Afterburner
    this.jetNoise = this.ctx.createBufferSource();
    this.jetNoise.buffer = this.noiseBuffer;
    this.jetNoise.loop = true;
    this.jetFilter = this.ctx.createBiquadFilter();
    this.jetFilter.type = 'bandpass';
    this.jetFilter.frequency.value = 450;
    this.jetFilter.Q.value = 0.7;
    this.jetGain = this.ctx.createGain();
    this.jetGain.gain.value = 0;
    this.jetNoise.connect(this.jetFilter);
    this.jetFilter.connect(this.jetGain);
    this.jetGain.connect(this.master);
    this.jetNoise.start();

    // 5. Helicopter Rotor Chop
    this.heliNoise = this.ctx.createBufferSource();
    this.heliNoise.buffer = this.noiseBuffer;
    this.heliNoise.loop = true;
    this.heliFilter = this.ctx.createBiquadFilter();
    this.heliFilter.type = 'lowpass';
    this.heliFilter.frequency.value = 260;

    this.heliChopGain = this.ctx.createGain();
    this.heliChopGain.gain.value = 0.5;

    this.heliLfo = this.ctx.createOscillator();
    this.heliLfo.type = 'sine';
    this.heliLfo.frequency.value = 11;
    this.heliLfoDepth = this.ctx.createGain();
    this.heliLfoDepth.gain.value = 0.48;
    this.heliLfo.connect(this.heliLfoDepth);
    this.heliLfoDepth.connect(this.heliChopGain.gain);
    this.heliLfo.start();

    this.heliMasterGain = this.ctx.createGain();
    this.heliMasterGain.gain.value = 0;

    this.heliNoise.connect(this.heliFilter);
    this.heliFilter.connect(this.heliChopGain);
    this.heliChopGain.connect(this.heliMasterGain);
    this.heliMasterGain.connect(this.master);
    this.heliNoise.start();

    this.ready = true;
  }

  playCannonFire(isBig = false) {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    const dur = isBig ? 0.65 : 0.32;

    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isBig ? 120 : 160, now);
    osc.frequency.exponentialRampToValueAtTime(isBig ? 22 : 34, now + dur);
    oGain.gain.setValueAtTime(isBig ? 0.85 : 0.5, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(oGain); oGain.connect(this.master);
    osc.start(now); osc.stop(now + dur + 0.02);

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const nFilter = this.ctx.createBiquadFilter();
    nFilter.type = 'lowpass';
    nFilter.frequency.setValueAtTime(isBig ? 900 : 1200, now);
    nFilter.frequency.exponentialRampToValueAtTime(120, now + dur);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(isBig ? 0.65 : 0.35, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(nFilter); nFilter.connect(nGain); nGain.connect(this.master);
    noise.start(now); noise.stop(now + dur + 0.02);
  }

  _playSynthStep() {
    if (!this.ready || !this.radioOn || !this.inCar) return;
    const now = this.ctx.currentTime;
    const bassNotes = [55, 55, 55, 55, 43.65, 43.65, 43.65, 43.65, 65.41, 65.41, 65.41, 65.41, 49, 49, 49, 49];
    const leadNotes = [220, 261.63, 329.63, 440, 174.61, 220, 261.63, 349.23, 261.63, 329.63, 392, 523.25, 196, 246.94, 293.66, 392];
    const step = this.radioStep % 16;
    this.radioStep++;

    const bassOsc = this.ctx.createOscillator();
    const bassFilter = this.ctx.createBiquadFilter();
    const bassGain = this.ctx.createGain();
    bassOsc.type = 'sawtooth';
    bassOsc.frequency.setValueAtTime(bassNotes[step], now);
    bassFilter.type = 'lowpass';
    bassFilter.frequency.setValueAtTime(420, now);
    bassFilter.frequency.exponentialRampToValueAtTime(110, now + 0.14);
    bassGain.gain.setValueAtTime(0.28, now);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    bassOsc.connect(bassFilter); bassFilter.connect(bassGain); bassGain.connect(this.radioGain);
    bassOsc.start(now); bassOsc.stop(now + 0.16);

    const leadOsc = this.ctx.createOscillator();
    const leadGain = this.ctx.createGain();
    leadOsc.type = 'triangle';
    leadOsc.frequency.setValueAtTime(leadNotes[step], now);
    leadGain.gain.setValueAtTime(0.14, now);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    leadOsc.connect(leadGain); leadGain.connect(this.radioGain);
    leadOsc.start(now); leadOsc.stop(now + 0.18);

    if (step % 4 === 0) {
      const kick = this.ctx.createOscillator();
      const kGain = this.ctx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(135, now);
      kick.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      kGain.gain.setValueAtTime(0.35, now);
      kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      kick.connect(kGain); kGain.connect(this.radioGain);
      kick.start(now); kick.stop(now + 0.13);
    }
  }

  setInCar(inCar) {
    this.inCar = inCar;
    this._syncRadioLoop();
  }

  _syncRadioLoop() {
    if (this.radioOn && this.inCar && this.ready) {
      if (!this.radioInterval) {
        this._playSynthStep();
        this.radioInterval = setInterval(() => this._playSynthStep(), 165);
      }
    } else if (this.radioInterval) {
      clearInterval(this.radioInterval);
      this.radioInterval = null;
    }
  }

  toggleRadio() {
    if (!this.ready) return false;
    this.radioOn = !this.radioOn;
    this._syncRadioLoop();
    return this.radioOn;
  }

  setRadioVolume(vol) {
    this.radioVolume = Math.max(0, Math.min(1, vol));
    if (this.radioGain) this.radioGain.gain.value = this.radioVolume;
    return this.radioVolume;
  }

  adjustRadioVolume(delta) {
    return this.setRadioVolume(this.radioVolume + delta);
  }

  async preloadBoostSample(url) {
    if (!url || this.boostBuffers[url] || this.loadingUrls[url]) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    this.loadingUrls[url] = true;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      this.boostBuffers[url] = await this.ctx.decodeAudioData(arr);
    } catch (_) {
    } finally {
      delete this.loadingUrls[url];
    }
  }

  _applyProfileCharacter(profile) {
    if (this.currentProfile === profile) return;
    this.currentProfile = profile;
    this.engineFilter.type = 'lowpass';
    this.engineFilter.Q.value = 0.7;

    if (profile === 'tank') {
      this.oscCore.type = 'sawtooth';
      this.oscHarmonic.type = 'square';
    } else if (profile === 'viper') {
      this.oscCore.type = 'sawtooth';
      this.oscHarmonic.type = 'triangle';
      this.engineFilter.Q.value = 1.4;
    } else if (profile === 'volt' || profile === 'electric') {
      this.oscCore.type = 'sine';
      this.oscHarmonic.type = 'sine';
      this.engineFilter.Q.value = 2.0;
    } else if (profile === 'plasma') {
      this.oscCore.type = 'triangle';
      this.oscHarmonic.type = 'sawtooth';
      this.engineFilter.Q.value = 3.2;
    } else if (profile === 'quantum') {
      this.oscCore.type = 'triangle';
      this.oscHarmonic.type = 'sine';
      this.engineFilter.Q.value = 2.4;
    } else if (profile === 'hyperion') {
      this.oscCore.type = 'sawtooth';
      this.oscHarmonic.type = 'square';
      this.engineFilter.Q.value = 2.8;
    } else if (profile === 'prop_plane') {
      // Starter Prop Plane: Deep radial piston-propeller thrum
      this.oscCore.type = 'sawtooth';
      this.oscHarmonic.type = 'triangle';
      this.engineFilter.Q.value = 1.6;
    } else if (profile === 'valkyrie_jet') {
      // Valkyrie Jet Mk-II: Dual-spool twin-afterburner turbojet
      this.oscCore.type = 'triangle';
      this.oscHarmonic.type = 'sawtooth';
      this.engineFilter.Q.value = 2.2;
    } else if (profile === 'stealth_jet') {
      // Apex Stealth Jet: High-frequency scramjet pulse
      this.oscCore.type = 'sine';
      this.oscHarmonic.type = 'triangle';
      this.engineFilter.Q.value = 3.0;
    } else if (profile === 'jet' || profile === 'heli') {
      this.oscCore.type = 'sine';
      this.oscHarmonic.type = 'triangle';
    } else {
      this.oscCore.type = 'triangle';
      this.oscHarmonic.type = 'sine';
    }
  }

  async _startBoostRoar(url) {
    if (!url || !this.ready) return;
    if (!this.boostBuffers[url]) await this.preloadBoostSample(url);
    const buffer = this.boostBuffers[url];
    if (!buffer || this.activeBoostSource) return;

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    if (buffer.duration > 1.2) {
      src.loopStart = buffer.duration * 0.15;
      src.loopEnd = buffer.duration * 0.85;
    }

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.6, now + 0.12);
    src.connect(gain); gain.connect(this.master);
    src.start(now);

    src.onended = () => {
      if (this.activeBoostSource === src) {
        this.activeBoostSource = null;
        this.activeBoostGain = null;
      }
    };
    this.activeBoostSource = src;
    this.activeBoostGain = gain;
  }

  _stopBoostRoar() {
    if (!this.activeBoostSource || !this.activeBoostGain || !this.ready) return;
    const now = this.ctx.currentTime;
    const src = this.activeBoostSource;
    const gain = this.activeBoostGain;
    this.activeBoostSource = null;
    this.activeBoostGain = null;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0.0001, now, 0.08);
    setTimeout(() => { try { src.stop(); } catch (_) {} }, 260);
  }

  updateVehicleAudio(active, speedNorm, boosting, driftIntensity, profile = 'v12', boostUrl = null) {
    if (!this.ready) return;
    const now = this.ctx.currentTime;

    if (!active) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.12);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      this.jetGain.gain.setTargetAtTime(0, now, 0.1);
      this.heliMasterGain.gain.setTargetAtTime(0, now, 0.1);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.wasBoosting) {
        this._stopBoostRoar();
        this.wasBoosting = false;
      }
      return;
    }

    this._applyProfileCharacter(profile);
    const clamped = Math.min(1, Math.max(0, speedNorm));

    // --- 4 DISTINCT AIRCRAFT ENGINE & BOOST AUDIO PROFILES ---
    if (profile === 'prop_plane' || profile === 'jet' || profile === 'valkyrie_jet' || profile === 'stealth_jet') {
      this.heliMasterGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.wasBoosting) { this._stopBoostRoar(); this.wasBoosting = false; }

      if (profile === 'prop_plane') {
        // Starter Prop Plane: Rhythmic radial propeller thump + supercharged prop boost
        const propFreq = 54 + clamped * 68 + (boosting ? 34 : 0);
        this.oscCore.frequency.setTargetAtTime(propFreq, now, 0.08);
        this.oscHarmonic.frequency.setTargetAtTime(propFreq * 1.5, now, 0.08);
        this.engineFilter.frequency.setTargetAtTime(boosting ? 460 : 210 + clamped * 160, now, 0.08);
        this.engineGain.gain.setTargetAtTime(0.09 + clamped * 0.08, now, 0.08);

        this.jetFilter.frequency.setTargetAtTime(boosting ? 420 : 190 + clamped * 160, now, 0.08);
        this.jetGain.gain.setTargetAtTime(0.10 + clamped * 0.18 + (boosting ? 0.24 : 0), now, 0.08);

        if (boosting) {
          this.nitroOsc.type = 'sawtooth';
          this.nitroSubOsc.type = 'triangle';
          this.nitroOsc.frequency.setTargetAtTime(112 + clamped * 55, now, 0.08);
          this.nitroSubOsc.frequency.setTargetAtTime(56 + clamped * 28, now, 0.08);
          this.nitroLfo.frequency.setTargetAtTime(24, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(14, now, 0.08);
          this.nitroFilter.frequency.setTargetAtTime(420, now, 0.08);
          this.nitroGain.gain.setTargetAtTime(0.16, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0.18, now, 0.08);
        } else {
          this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
        }
      } else if (profile === 'valkyrie_jet') {
        // Valkyrie Jet Mk-II: Twin-spool military turbofan + cracking dual-afterburner roar
        const turbineFreq = 115 + clamped * 145 + (boosting ? 75 : 0);
        this.oscCore.frequency.setTargetAtTime(turbineFreq, now, 0.08);
        this.oscHarmonic.frequency.setTargetAtTime(turbineFreq * 1.498, now, 0.08);
        this.engineFilter.frequency.setTargetAtTime(boosting ? 840 : 390 + clamped * 220, now, 0.08);
        this.engineGain.gain.setTargetAtTime(0.07 + clamped * 0.07, now, 0.08);

        this.jetFilter.frequency.setTargetAtTime(boosting ? 760 : 280 + clamped * 320, now, 0.08);
        this.jetGain.gain.setTargetAtTime(0.14 + clamped * 0.26 + (boosting ? 0.36 : 0), now, 0.08);

        if (boosting) {
          this.nitroOsc.type = 'sawtooth';
          this.nitroSubOsc.type = 'square';
          this.nitroOsc.frequency.setTargetAtTime(92 + clamped * 78, now, 0.08);
          this.nitroSubOsc.frequency.setTargetAtTime(46 + clamped * 39, now, 0.08);
          this.nitroLfo.frequency.setTargetAtTime(16, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(10, now, 0.08);
          this.nitroFilter.frequency.setTargetAtTime(360, now, 0.08);
          this.nitroGain.gain.setTargetAtTime(0.18, now, 0.08);
          this.nitroNoiseFilter.frequency.setTargetAtTime(640, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0.28, now, 0.08);
        } else {
          this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
        }
      } else if (profile === 'stealth_jet') {
        // Apex Stealth Jet: High-tech scramjet turbine + supersonic sonic-boom boost
        const stealthFreq = 190 + clamped * 210 + (boosting ? 130 : 0);
        this.oscCore.frequency.setTargetAtTime(stealthFreq, now, 0.08);
        this.oscHarmonic.frequency.setTargetAtTime(stealthFreq * 2.5, now, 0.08);
        this.engineFilter.frequency.setTargetAtTime(boosting ? 1350 : 620 + clamped * 340, now, 0.08);
        this.engineGain.gain.setTargetAtTime(0.06 + clamped * 0.06, now, 0.08);

        this.jetFilter.frequency.setTargetAtTime(boosting ? 1150 : 440 + clamped * 420, now, 0.08);
        this.jetGain.gain.setTargetAtTime(0.12 + clamped * 0.24 + (boosting ? 0.34 : 0), now, 0.08);

        if (boosting) {
          this.nitroOsc.type = 'sine';
          this.nitroSubOsc.type = 'sawtooth';
          this.nitroOsc.frequency.setTargetAtTime(340 + clamped * 280, now, 0.08);
          this.nitroSubOsc.frequency.setTargetAtTime(68 + clamped * 52, now, 0.08);
          this.nitroLfo.frequency.setTargetAtTime(9, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(22, now, 0.08);
          this.nitroFilter.frequency.setTargetAtTime(1100, now, 0.08);
          this.nitroGain.gain.setTargetAtTime(0.17, now, 0.08);
          this.nitroNoiseFilter.frequency.setTargetAtTime(1250, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0.24, now, 0.08);
        } else {
          this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
        }
      } else {
        // Raptor Fighter Jet ('jet'): Crisp supersonic fighter whine + plasma afterburner
        const turbineFreq = 145 + clamped * 165 + (boosting ? 95 : 0);
        this.oscCore.frequency.setTargetAtTime(turbineFreq, now, 0.08);
        this.oscHarmonic.frequency.setTargetAtTime(turbineFreq * 2.02, now, 0.08);
        this.engineFilter.frequency.setTargetAtTime(boosting ? 980 : 480, now, 0.08);
        this.engineGain.gain.setTargetAtTime(0.06 + clamped * 0.06, now, 0.08);

        this.jetFilter.frequency.setTargetAtTime(boosting ? 920 : 330 + clamped * 360, now, 0.08);
        this.jetGain.gain.setTargetAtTime(0.13 + clamped * 0.25 + (boosting ? 0.35 : 0), now, 0.08);

        if (boosting) {
          this.nitroOsc.type = 'triangle';
          this.nitroSubOsc.type = 'sine';
          this.nitroOsc.frequency.setTargetAtTime(240 + clamped * 180, now, 0.08);
          this.nitroSubOsc.frequency.setTargetAtTime(120 + clamped * 90, now, 0.08);
          this.nitroLfo.frequency.setTargetAtTime(12, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(16, now, 0.08);
          this.nitroFilter.frequency.setTargetAtTime(780, now, 0.08);
          this.nitroGain.gain.setTargetAtTime(0.15, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0.20, now, 0.08);
        } else {
          this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
          this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
        }
      }
      return;
    }

    if (profile === 'heli') {
      this.jetGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.wasBoosting) { this._stopBoostRoar(); this.wasBoosting = false; }

      this.oscCore.frequency.setTargetAtTime(68 + clamped * 24 + (boosting ? 18 : 0), now, 0.08);
      this.oscHarmonic.frequency.setTargetAtTime(136 + clamped * 48, now, 0.08);
      this.engineFilter.frequency.setTargetAtTime(240, now, 0.08);
      this.engineGain.gain.setTargetAtTime(0.08, now, 0.08);

      this.heliLfo.frequency.setTargetAtTime(11 + clamped * 4.5 + (boosting ? 3.5 : 0), now, 0.1);
      this.heliFilter.frequency.setTargetAtTime(boosting ? 380 : 240 + clamped * 80, now, 0.1);
      this.heliMasterGain.gain.setTargetAtTime(0.45 + clamped * 0.2 + (boosting ? 0.2 : 0), now, 0.08);
      return;
    }

    if (profile === 'tank') {
      this.jetGain.gain.setTargetAtTime(0, now, 0.08);
      this.heliMasterGain.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.08);
      this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.wasBoosting) { this._stopBoostRoar(); this.wasBoosting = false; }

      const dieselFreq = 26 + clamped * 32;
      this.oscCore.frequency.setTargetAtTime(dieselFreq, now, 0.08);
      this.oscHarmonic.frequency.setTargetAtTime(dieselFreq * 1.5, now, 0.08);
      this.engineFilter.frequency.setTargetAtTime(125 + clamped * 110, now, 0.08);
      this.engineGain.gain.setTargetAtTime(0.18 + clamped * 0.12, now, 0.08);
      return;
    }

    // Car & Futuristic Profiles
    this.jetGain.gain.setTargetAtTime(0, now, 0.08);
    this.heliMasterGain.gain.setTargetAtTime(0, now, 0.08);

    let baseFreq = 40 + clamped * 52;
    let harmonicMult = 1.5;
    let cutoff = 140 + clamped * 140;
    let cruiseGain = 0.055 + clamped * 0.035;

    if (profile === 'viper') {
      baseFreq = 38 + clamped * 66;
      harmonicMult = 1.25;
      cutoff = 155 + clamped * 230;
      cruiseGain = 0.052 + clamped * 0.038;
    } else if (profile === 'volt' || profile === 'electric') {
      baseFreq = 85 + clamped * 175;
      harmonicMult = 2.5;
      cutoff = 260 + clamped * 440;
      cruiseGain = 0.036 + clamped * 0.026;
    } else if (profile === 'plasma') {
      baseFreq = 62 + clamped * 88;
      harmonicMult = 2.01;
      cutoff = 210 + clamped * 320;
      cruiseGain = 0.044 + clamped * 0.032;
    } else if (profile === 'quantum') {
      baseFreq = 104 + clamped * 110;
      harmonicMult = 1.498;
      cutoff = 280 + clamped * 360;
      cruiseGain = 0.042 + clamped * 0.028;
    } else if (profile === 'hyperion') {
      baseFreq = 31 + clamped * 46;
      harmonicMult = 0.5;
      cutoff = 115 + clamped * 195;
      cruiseGain = 0.062 + clamped * 0.038;
    }

    this.oscCore.frequency.setTargetAtTime(baseFreq, now, 0.09);
    this.oscHarmonic.frequency.setTargetAtTime(baseFreq * harmonicMult, now, 0.09);
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.09);

    const hasSample = !!(boostUrl && this.boostBuffers[boostUrl]);
    const targetEngineGain = boosting && hasSample ? 0.008 : cruiseGain;
    this.engineGain.gain.setTargetAtTime(targetEngineGain, now, 0.09);

    if (boosting && !hasSample) {
      if (profile === 'viper') {
        this.nitroOsc.type = 'sawtooth';
        this.nitroSubOsc.type = 'square';
        this.nitroOsc.frequency.setTargetAtTime(84 + clamped * 96, now, 0.08);
        this.nitroSubOsc.frequency.setTargetAtTime(42 + clamped * 48, now, 0.08);
        this.nitroLfo.frequency.setTargetAtTime(18, now, 0.1);
        this.nitroLfoGain.gain.setTargetAtTime(6, now, 0.1);
        this.nitroFilter.frequency.setTargetAtTime(340 + clamped * 320, now, 0.09);
        this.nitroFilter.Q.value = 1.5;
        this.nitroGain.gain.setTargetAtTime(0.18, now, 0.08);
        this.nitroNoiseFilter.frequency.setTargetAtTime(520 + clamped * 420, now, 0.09);
        this.nitroNoiseFilter.Q.value = 1.2;
        this.nitroNoiseGain.gain.setTargetAtTime(0.24, now, 0.08);
      } else if (profile === 'volt' || profile === 'electric') {
        this.nitroOsc.type = 'sine';
        this.nitroSubOsc.type = 'triangle';
        this.nitroOsc.frequency.setTargetAtTime(280 + clamped * 360, now, 0.09);
        this.nitroSubOsc.frequency.setTargetAtTime(560 + clamped * 520, now, 0.09);
        this.nitroLfo.frequency.setTargetAtTime(4, now, 0.1);
        this.nitroLfoGain.gain.setTargetAtTime(12, now, 0.1);
        this.nitroFilter.frequency.setTargetAtTime(980 + clamped * 680, now, 0.09);
        this.nitroFilter.Q.value = 2.4;
        this.nitroGain.gain.setTargetAtTime(0.13, now, 0.09);
        this.nitroNoiseFilter.frequency.setTargetAtTime(1400 + clamped * 700, now, 0.09);
        this.nitroNoiseFilter.Q.value = 2.2;
        this.nitroNoiseGain.gain.setTargetAtTime(0.16, now, 0.09);
      } else if (profile === 'plasma') {
        this.nitroOsc.type = 'triangle';
        this.nitroSubOsc.type = 'sawtooth';
        this.nitroOsc.frequency.setTargetAtTime(155 + clamped * 190, now, 0.09);
        this.nitroSubOsc.frequency.setTargetAtTime(310 + clamped * 380, now, 0.09);
        this.nitroLfo.frequency.setTargetAtTime(14, now, 0.08);
        this.nitroLfoGain.gain.setTargetAtTime(26, now, 0.08);
        this.nitroFilter.frequency.setTargetAtTime(640 + clamped * 480, now, 0.09);
        this.nitroFilter.Q.value = 3.5;
        this.nitroGain.gain.setTargetAtTime(0.16, now, 0.09);
        this.nitroNoiseFilter.frequency.setTargetAtTime(920 + clamped * 520, now, 0.09);
        this.nitroNoiseFilter.Q.value = 1.8;
        this.nitroNoiseGain.gain.setTargetAtTime(0.18, now, 0.09);
      } else if (profile === 'quantum') {
        this.nitroOsc.type = 'sine';
        this.nitroSubOsc.type = 'sine';
        this.nitroOsc.frequency.setTargetAtTime(220 + clamped * 210, now, 0.1);
        this.nitroSubOsc.frequency.setTargetAtTime((220 + clamped * 210) * 1.498, now, 0.1);
        this.nitroLfo.frequency.setTargetAtTime(7.5, now, 0.1);
        this.nitroLfoGain.gain.setTargetAtTime(18, now, 0.1);
        this.nitroFilter.frequency.setTargetAtTime(860 + clamped * 540, now, 0.1);
        this.nitroFilter.Q.value = 2.2;
        this.nitroGain.gain.setTargetAtTime(0.15, now, 0.09);
        this.nitroNoiseFilter.frequency.setTargetAtTime(1180 + clamped * 580, now, 0.1);
        this.nitroNoiseGain.gain.setTargetAtTime(0.15, now, 0.09);
      } else if (profile === 'hyperion') {
        this.nitroOsc.type = 'sawtooth';
        this.nitroSubOsc.type = 'sawtooth';
        this.nitroOsc.frequency.setTargetAtTime(64 + clamped * 88, now, 0.09);
        this.nitroSubOsc.frequency.setTargetAtTime(32 + clamped * 44, now, 0.09);
        this.nitroLfo.frequency.setTargetAtTime(11, now, 0.1);
        this.nitroLfoGain.gain.setTargetAtTime(9, now, 0.1);
        this.nitroFilter.frequency.setTargetAtTime(280 + clamped * 260, now, 0.09);
        this.nitroFilter.Q.value = 2.6;
        this.nitroGain.gain.setTargetAtTime(0.20, now, 0.08);
        this.nitroNoiseFilter.frequency.setTargetAtTime(360 + clamped * 320, now, 0.09);
        this.nitroNoiseFilter.Q.value = 0.85;
        this.nitroNoiseGain.gain.setTargetAtTime(0.28, now, 0.08);
      } else {
        this.nitroOsc.type = 'sawtooth';
        this.nitroSubOsc.type = 'triangle';
        this.nitroOsc.frequency.setTargetAtTime(72 + clamped * 68, now, 0.1);
        this.nitroSubOsc.frequency.setTargetAtTime(144 + clamped * 136, now, 0.1);
        this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.1);
        this.nitroFilter.frequency.setTargetAtTime(260 + clamped * 180, now, 0.1);
        this.nitroFilter.Q.value = 1.0;
        this.nitroGain.gain.setTargetAtTime(0.16, now, 0.09);
        this.nitroNoiseFilter.frequency.setTargetAtTime(380 + clamped * 280, now, 0.1);
        this.nitroNoiseGain.gain.setTargetAtTime(0.22, now, 0.09);
      }
    } else {
      this.nitroGain.gain.setTargetAtTime(0, now, 0.09);
      this.nitroNoiseGain.gain.setTargetAtTime(0, now, 0.09);
      this.nitroLfoGain.gain.setTargetAtTime(0, now, 0.09);
    }

    if (boosting && hasSample && !this.wasBoosting) this._startBoostRoar(boostUrl);
    else if ((!boosting || !hasSample) && this.wasBoosting) this._stopBoostRoar();
    this.wasBoosting = boosting && hasSample;

    this.screechGain.gain.setTargetAtTime(Math.min(0.08, driftIntensity * 0.1), now, 0.06);
  }

  updateFootsteps(dt, moving, sprinting) {
    if (!this.ready || !moving) {
      this.footstepTimer = 0.1;
      return;
    }
    this.footstepTimer -= dt;
    if (this.footstepTimer <= 0) {
      this.footstepTimer = sprinting ? 0.27 : 0.44;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110 + Math.random() * 20, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.07);
      gain.gain.setValueAtTime(sprinting ? 0.12 : 0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain); gain.connect(this.master);
      osc.start(now); osc.stop(now + 0.08);
    }
  }

  playDoorChime() {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    [480, 720].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.07);
      g.gain.setValueAtTime(0.12, now + i * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.16);
      osc.connect(g); g.connect(this.master);
      osc.start(now + i * 0.07); osc.stop(now + i * 0.07 + 0.17);
    });
  }

  playHorn() {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    [311.13, 392.0].forEach(freq => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(g); g.connect(this.master);
      osc.start(now); osc.stop(now + 0.36);
    });
  }
}