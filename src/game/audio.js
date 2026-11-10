// CYBEROFFICE: Synthesized Cyber-Noir Audio & Background Music Engine
// Fully generative Web Audio API music sequencer and SFX
// 100% offline, zero external audio assets required.

let ctx = null
let musicSequencer = null
let muted = false
let musicVolume = 0.35
let currentTrack = 'cyber_noir' // cyber_noir | neon_pulse | matrix_lockdown

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone({ freq = 440, type = 'sine', dur = 0.15, vol = 0.18, delay = 0, glideTo = null, attack = 0.012, release = null }) {
  if (muted) return
  const c = getCtx()
  const t0 = c.currentTime + delay
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(vol * (musicVolume / 0.35), t0 + attack)
  const rel = release ?? dur
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + rel)
  osc.connect(gain).connect(c.destination)
  osc.start(t0)
  osc.stop(t0 + rel + 0.05)
}

function noiseBurst({ dur = 0.2, vol = 0.15, delay = 0, filterFreq = 1200, filterType = 'lowpass' }) {
  if (muted) return
  const c = getCtx()
  const t0 = c.currentTime + delay
  const bufferSize = Math.max(1, Math.floor(c.sampleRate * dur))
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
  const src = c.createBufferSource()
  src.buffer = buffer
  const filt = c.createBiquadFilter()
  filt.type = filterType
  filt.frequency.value = filterFreq
  const gain = c.createGain()
  gain.gain.setValueAtTime(vol * (musicVolume / 0.35), t0)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(filt).connect(gain).connect(c.destination)
  src.start(t0)
}

// -------------------------------------------------------------
// PROCEDURAL CYBERPUNK BACKGROUND MUSIC ENGINE
// 16-step rhythmic bassline, arpeggios, kick, and cyber atmosphere
// -------------------------------------------------------------
class CyberMusicEngine {
  constructor() {
    this.timerId = null
    this.step = 0
    this.tempo = 112 // BPM
    this.isPlaying = false
    this.masterGain = null

    // Track sound palettes
    this.tracks = {
      cyber_noir: {
        tempo: 108,
        bassScale: [55, 55, 65.41, 73.42, 82.41, 55, 65.41, 73.42], // A1, C2, D2, E2
        arpScale: [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33], // Am pentatonic
        kickFreq: 120,
        filterFreq: 1100
      },
      neon_pulse: {
        tempo: 122,
        bassScale: [65.41, 65.41, 77.78, 87.31, 98, 65.41, 77.78, 98], // C2, Eb2, F2, G2
        arpScale: [261.63, 311.13, 349.23, 392, 466.16, 523.25, 622.25], // Cm pentatonic
        kickFreq: 140,
        filterFreq: 1600
      },
      matrix_lockdown: {
        tempo: 116,
        bassScale: [49, 49, 58.27, 65.41, 73.42, 49, 58.27, 73.42], // B0, D1, E1, F#1
        arpScale: [196, 233.08, 261.63, 293.66, 349.23, 392, 466.16], // Bm pentatonic
        kickFreq: 110,
        filterFreq: 900
      }
    }
  }

  start() {
    if (this.isPlaying) return
    const c = getCtx()
    this.masterGain = c.createGain()
    this.masterGain.gain.setValueAtTime(muted ? 0.0001 : musicVolume * 0.45, c.currentTime)
    this.masterGain.connect(c.destination)
    this.isPlaying = true
    this.step = 0
    this._scheduleNextStep()
  }

  stop() {
    if (!this.isPlaying) return
    this.isPlaying = false
    if (this.timerId) {
      clearTimeout(this.timerId)
      this.timerId = null
    }
    if (this.masterGain) {
      try {
        this.masterGain.gain.setValueAtTime(0.0001, getCtx().currentTime)
      } catch (e) {}
    }
  }

  setVolume(vol) {
    musicVolume = Math.max(0, Math.min(1, vol))
    if (this.masterGain && !muted) {
      this.masterGain.gain.setValueAtTime(musicVolume * 0.45, getCtx().currentTime)
    }
  }

  setTrack(trackKey) {
    if (this.tracks[trackKey]) {
      currentTrack = trackKey
    }
  }

  _scheduleNextStep() {
    if (!this.isPlaying) return
    const c = getCtx()
    const track = this.tracks[currentTrack] || this.tracks.cyber_noir
    const stepDuration = 60 / track.tempo / 4 // 16th note in seconds

    if (!muted) {
      this._playStep(this.step, track, c)
    }

    this.step = (this.step + 1) % 16
    this.timerId = setTimeout(() => this._scheduleNextStep(), stepDuration * 1000)
  }

  _playStep(step, track, c) {
    const t = c.currentTime

    // 1. Electronic Cyber Kick (on beats 0, 4, 8, 12 - four-on-the-floor)
    if (step % 4 === 0) {
      const kickOsc = c.createOscillator()
      const kickGain = c.createGain()
      kickOsc.type = 'sine'
      kickOsc.frequency.setValueAtTime(track.kickFreq, t)
      kickOsc.frequency.exponentialRampToValueAtTime(32, t + 0.14)
      kickGain.gain.setValueAtTime(0.35, t)
      kickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15)
      kickOsc.connect(kickGain).connect(this.masterGain)
      kickOsc.start(t)
      kickOsc.stop(t + 0.16)
    }

    // 2. Cyber Snare / Clap (on beats 4 and 12)
    if (step === 4 || step === 12) {
      const snareNoise = c.createBuffer(1, Math.floor(c.sampleRate * 0.12), c.sampleRate)
      const data = snareNoise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
      const src = c.createBufferSource()
      src.buffer = snareNoise
      const filt = c.createBiquadFilter()
      filt.type = 'bandpass'
      filt.frequency.value = 1600
      filt.Q.value = 2
      const gain = c.createGain()
      gain.gain.setValueAtTime(0.2, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
      src.connect(filt).connect(gain).connect(this.masterGain)
      src.start(t)
    }

    // 3. Crisp Cyber Hi-Hat (on offbeats and 16ths)
    if (step % 2 === 0) {
      const hatLen = step % 4 === 2 ? 0.06 : 0.03
      const hatBuf = c.createBuffer(1, Math.floor(c.sampleRate * hatLen), c.sampleRate)
      const data = hatBuf.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
      const src = c.createBufferSource()
      src.buffer = hatBuf
      const filt = c.createBiquadFilter()
      filt.type = 'highpass'
      filt.frequency.value = 7500
      const gain = c.createGain()
      gain.gain.setValueAtTime(0.06, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + hatLen)
      src.connect(filt).connect(gain).connect(this.masterGain)
      src.start(t)
    }

    // 4. Pulsing Cyber Bassline (rolling 16th notes with octave jumps)
    if (step % 2 === 0 || step === 3 || step === 7 || step === 11 || step === 15) {
      const bassIdx = Math.floor(step / 2) % track.bassScale.length
      const baseFreq = track.bassScale[bassIdx]
      const freq = (step === 7 || step === 15) ? baseFreq * 2 : baseFreq
      const bassOsc = c.createOscillator()
      const bassGain = c.createGain()
      const bassFilt = c.createBiquadFilter()
      bassOsc.type = 'sawtooth'
      bassOsc.frequency.setValueAtTime(freq, t)
      bassFilt.type = 'lowpass'
      bassFilt.frequency.setValueAtTime(380, t)
      bassFilt.frequency.exponentialRampToValueAtTime(140, t + 0.12)
      bassGain.gain.setValueAtTime(0.22, t)
      bassGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
      bassOsc.connect(bassFilt).connect(bassGain).connect(this.masterGain)
      bassOsc.start(t)
      bassOsc.stop(t + 0.15)
    }

    // 5. Shimmering Cyber Arpeggio Lead (futuristic synth plucked notes)
    if (step % 2 === 1 || step === 0 || step === 6 || step === 10) {
      const arpNotes = track.arpScale
      const noteIdx = (step * 3 + Math.floor(step / 4)) % arpNotes.length
      const freq = arpNotes[noteIdx]
      const arpOsc = c.createOscillator()
      const arpGain = c.createGain()
      const arpFilt = c.createBiquadFilter()
      arpOsc.type = 'square'
      arpOsc.frequency.setValueAtTime(freq, t)
      arpFilt.type = 'bandpass'
      arpFilt.frequency.setValueAtTime(track.filterFreq, t)
      arpFilt.Q.value = 3
      arpGain.gain.setValueAtTime(0.07, t)
      arpGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18)
      arpOsc.connect(arpFilt).connect(arpGain).connect(this.masterGain)
      arpOsc.start(t)
      arpOsc.stop(t + 0.2)
    }
  }
}

musicSequencer = new CyberMusicEngine()

export const audio = {
  // --- UI micro-sounds ---
  click() { tone({ freq: 740, type: 'square', dur: 0.05, vol: 0.1 }) },
  hover() { tone({ freq: 1100, type: 'sine', dur: 0.03, vol: 0.04 }) },

  // --- Answers & Verdicts ---
  correct() {
    tone({ freq: 523.25, type: 'triangle', dur: 0.12, vol: 0.16 })
    tone({ freq: 659.25, type: 'triangle', dur: 0.14, vol: 0.15, delay: 0.08 })
    tone({ freq: 783.99, type: 'triangle', dur: 0.22, vol: 0.16, delay: 0.16 })
    tone({ freq: 1200, type: 'square', dur: 0.04, vol: 0.07, delay: 0.42 })
    tone({ freq: 1200, type: 'square', dur: 0.04, vol: 0.07, delay: 0.48 })
  },
  wrong() {
    tone({ freq: 220, type: 'sawtooth', dur: 0.28, vol: 0.14, glideTo: 110 })
    noiseBurst({ dur: 0.18, vol: 0.1, filterFreq: 800 })
  },
  lifeLost() {
    tone({ freq: 180, type: 'square', dur: 0.35, vol: 0.13, glideTo: 60 })
    noiseBurst({ dur: 0.12, vol: 0.08, filterFreq: 400, delay: 0.1 })
  },

  // --- Level & Game Progression ---
  levelUp() {
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone({ freq: f, type: 'triangle', dur: 0.25, vol: 0.17, delay: i * 0.11 })
    )
    tone({ freq: 1046.5, type: 'sine', dur: 0.4, vol: 0.1, delay: 0.5 })
  },
  achievement() {
    tone({ freq: 880, type: 'sine', dur: 0.1, vol: 0.12 })
    tone({ freq: 1174.66, type: 'sine', dur: 0.18, vol: 0.14, delay: 0.1 })
  },
  gameOver() {
    ;[392, 349.2, 293.6, 220].forEach((f, i) =>
      tone({ freq: f, type: 'sawtooth', dur: 0.3, vol: 0.12, delay: i * 0.15 })
    )
    noiseBurst({ dur: 0.5, vol: 0.08, filterFreq: 300, delay: 0.6 })
  },

  // --- Social Engineering Specific Sounds ---
  vishingRing() {
    // Telephone dial tone & ring
    tone({ freq: 440, type: 'sine', dur: 0.4, vol: 0.12 })
    tone({ freq: 480, type: 'sine', dur: 0.4, vol: 0.12 })
    tone({ freq: 440, type: 'sine', dur: 0.4, vol: 0.12, delay: 0.6 })
    tone({ freq: 480, type: 'sine', dur: 0.4, vol: 0.12, delay: 0.6 })
  },
  badgeScan() {
    // RFID Security badge swipe beep
    tone({ freq: 1800, type: 'sine', dur: 0.08, vol: 0.15 })
    tone({ freq: 2400, type: 'sine', dur: 0.12, vol: 0.12, delay: 0.08 })
  },
  usbInsert() {
    // USB device connection chime
    tone({ freq: 587.33, type: 'triangle', dur: 0.1, vol: 0.14 })
    tone({ freq: 880, type: 'triangle', dur: 0.15, vol: 0.14, delay: 0.1 })
  },
  newEmail() {
    tone({ freq: 600, type: 'sine', dur: 0.08, vol: 0.08 })
    tone({ freq: 900, type: 'sine', dur: 0.14, vol: 0.1, delay: 0.07 })
  },

  // --- Story Narrative Audio ---
  incomingTransmission() {
    tone({ freq: 900, type: 'square', dur: 0.06, vol: 0.1 })
    tone({ freq: 900, type: 'square', dur: 0.06, vol: 0.1, delay: 0.09 })
    tone({ freq: 1200, type: 'square', dur: 0.18, vol: 0.12, delay: 0.18 })
    noiseBurst({ dur: 0.08, vol: 0.06, filterFreq: 3000, delay: 0.36 })
    tone({ freq: 440, type: 'sine', dur: 0.5, vol: 0.04, delay: 0.4 })
  },
  briefing() {
    tone({ freq: 220, type: 'triangle', dur: 0.3, vol: 0.12 })
    tone({ freq: 440, type: 'sine', dur: 0.08, vol: 0.1, delay: 0.32 })
    tone({ freq: 550, type: 'sine', dur: 0.08, vol: 0.1, delay: 0.42 })
    tone({ freq: 660, type: 'sine', dur: 0.2, vol: 0.12, delay: 0.52 })
  },
  echoOnline() {
    const freqs = [220, 330, 440, 550, 660, 880]
    freqs.forEach((f, i) =>
      tone({ freq: f, type: 'sine', dur: 0.2, vol: 0.1 - i * 0.01, delay: i * 0.06 })
    )
    tone({ freq: 1760, type: 'sine', dur: 0.35, vol: 0.08, delay: 0.42 })
    noiseBurst({ dur: 0.1, vol: 0.05, filterFreq: 8000, delay: 0.5 })
  },
  alarmPulse() {
    for (let i = 0; i < 3; i++) {
      tone({ freq: 880, type: 'square', dur: 0.08, vol: 0.14, delay: i * 0.22 })
      tone({ freq: 440, type: 'sawtooth', dur: 0.06, vol: 0.08, delay: i * 0.22 + 0.09 })
    }
  },
  villainReveal() {
    tone({ freq: 55, type: 'sawtooth', dur: 0.6, vol: 0.15 })
    tone({ freq: 58, type: 'sawtooth', dur: 0.6, vol: 0.12 })
    tone({ freq: 110, type: 'square', dur: 0.15, vol: 0.08 })
    noiseBurst({ dur: 0.35, vol: 0.12, filterFreq: 600 })
  },

  // --- Background Cyber Music Controls ---
  startMusic() {
    musicSequencer.start()
  },
  stopMusic() {
    musicSequencer.stop()
  },
  setMusicVolume(vol) {
    musicSequencer.setVolume(vol)
  },
  setTrack(trackKey) {
    musicSequencer.setTrack(trackKey)
  },
  getCurrentTrack() {
    return currentTrack
  },
  toggleMute() {
    muted = !muted
    if (muted) {
      if (musicSequencer.masterGain) {
        musicSequencer.masterGain.gain.setValueAtTime(0.0001, getCtx().currentTime)
      }
    } else {
      musicSequencer.start()
      if (musicSequencer.masterGain) {
        musicSequencer.masterGain.gain.setValueAtTime(musicVolume * 0.45, getCtx().currentTime)
      }
    }
    return muted
  },
  isMuted() { return muted },
  startAmbient() {
    this.startMusic()
  },
  stopAmbient() {
    this.stopMusic()
  }
}
