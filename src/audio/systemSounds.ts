export type SystemSound = 'dock' | 'open' | 'close' | 'error' | 'tick'

const MUTE_KEY = 'aqua-sound-muted'

let ctx: AudioContext | null = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  return ctx
}

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
  } catch {
    /* ignore */
  }
}

export async function unlockAudio() {
  const audio = getCtx()
  if (!audio) return
  if (audio.state === 'suspended') {
    try {
      await audio.resume()
    } catch {
      /* ignore */
    }
  }
}

type Tone = {
  freq: number
  endFreq?: number
  duration: number
  type?: OscillatorType
  gain?: number
  delay?: number
}

function tone(audio: AudioContext, opts: Tone) {
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  const now = audio.currentTime + (opts.delay ?? 0)
  const vol = opts.gain ?? 0.1
  osc.type = opts.type ?? 'sine'
  osc.frequency.setValueAtTime(opts.freq, now)
  if (opts.endFreq != null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(opts.endFreq, 1), now + opts.duration)
  }
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start(now)
  osc.stop(now + opts.duration + 0.02)
}

const PATCHES: Record<SystemSound, Tone[]> = {
  dock: [{ freq: 820, duration: 0.04, type: 'triangle', gain: 0.09 }],
  open: [{ freq: 420, endFreq: 920, duration: 0.12, type: 'sine', gain: 0.1 }],
  close: [{ freq: 720, endFreq: 280, duration: 0.14, type: 'sine', gain: 0.09 }],
  error: [
    { freq: 220, duration: 0.09, type: 'square', gain: 0.07 },
    { freq: 180, duration: 0.12, type: 'square', gain: 0.06, delay: 0.11 },
  ],
  tick: [{ freq: 1100, duration: 0.025, type: 'triangle', gain: 0.05 }],
}

export function playSound(name: SystemSound) {
  if (typeof document !== 'undefined' && document.hidden) return
  if (isMuted()) return
  const audio = getCtx()
  if (!audio) return
  if (audio.state === 'suspended') {
    void audio.resume().then(() => {
      for (const t of PATCHES[name]) tone(audio, t)
    })
    return
  }
  for (const t of PATCHES[name]) tone(audio, t)
}
