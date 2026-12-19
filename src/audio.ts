// A quiet, slowly shifting chord. No audio is initialized until the user opts in.
export function setupAudio(button: HTMLButtonElement) {
  if (!window.AudioContext) {
    button.hidden = true
    return
  }
  let context: AudioContext | undefined
  let volume: GainNode
  let enabled = false
  let fadeTimer: number

  function createSound() {
    const ctx = new AudioContext()
    volume = ctx.createGain()
    volume.gain.value = 0
    volume.connect(ctx.destination)
    const notes = [73.42, 110, 146.83, 220.22, 277.18, 329.63]
    notes.forEach((frequency, i) => {
      const tone = ctx.createOscillator()
      const gain = ctx.createGain()
      const wave = ctx.createOscillator()
      const depth = ctx.createGain()
      tone.frequency.value = frequency
      wave.frequency.value = 0.025 + i * 0.013
      gain.gain.value = .052 / (1 + i * .65)
      depth.gain.value = gain.gain.value * .8
      wave.connect(depth).connect(gain.gain)
      tone.connect(gain).connect(volume)
      wave.start()
      tone.start()
    })
    return ctx
  }

  function update() {
    if (!context) return
    const playing = enabled && !document.hidden
    window.clearTimeout(fadeTimer)
    if (playing) void context.resume()
    volume.gain.setTargetAtTime(playing ? 1 : 0, context.currentTime, playing ? .6 : .08)
    if (!playing) fadeTimer = window.setTimeout(() => context?.suspend(), 500)
    button.setAttribute('aria-pressed', String(enabled))
    button.title = enabled ? 'Turn off ambient sound' : 'Turn on ambient sound'
    button.querySelector('use')!.setAttribute('href', enabled ? '#sound' : '#mute')
  }

  button.addEventListener('click', () => {
    context ??= createSound()
    enabled = !enabled
    update()
  })
  document.addEventListener('visibilitychange', update)
}
