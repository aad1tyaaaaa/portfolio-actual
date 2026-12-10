'use client'

import { useEffect } from 'react'

// UI click sound on every button/link: a short synthesized "pop" (Web Audio, no files).
// the S1/S2 music toggle already makes sound
const skip = '.home-audio-btn'

export default function ClickVoice() {
  useEffect(() => {
    let ctx: AudioContext | null = null
    const pop = () => {
      ctx ??= new AudioContext()
      if (ctx.state === 'suspended') ctx.resume()
      const t = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain()
      osc.type = 'triangle' // carries better than sine on laptop/phone speakers
      // slight random pitch so repeated clicks don't sound robotic
      const f = 520 + Math.random() * 80
      osc.frequency.setValueAtTime(f, t)
      osc.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.06) // quick upward "bloop"
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.6, t + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.16)
    }
    // pointerdown, not click: plays before a link navigates away, and still counts as a user gesture for audio
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element).closest('button, a, [role="button"]')
      if (el && !el.matches(skip)) pop()
    }
    addEventListener('pointerdown', onDown, true)
    return () => { removeEventListener('pointerdown', onDown, true); ctx?.close() }
  }, [])
  return null
}
