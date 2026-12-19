import { dateLabel, eonAt, eons, milestones, position, timeline } from './history'
import { setupAudio } from './audio'

const byId = (id: string) => document.getElementById(id)!
const button = (id: string) => byId(id) as HTMLButtonElement
const pad = (n: number) => String(n).padStart(2, '0')
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const last = timeline.length - 1
const rail = byId('rail')
const hero = byId('hero')
const backdrop = byId('backdrop')
const overview = byId('overview')
const playback = button('playback')
const panel = byId('panel') as HTMLDialogElement
const content = byId('content')
let current = -1
let timer: number | undefined

const icon = (name: string) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const thumbnail = (id: string) => `<img src="assets/thumbs/${id}.webp" alt="" draggable="false">`
const sourceLink = (label: string, url: string) =>
  `<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('external')}</a>`

byId('total').textContent = pad(timeline.length)
// At a scroll snap point a half-step can land exactly on the viewport edge.
const markerVisibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('clipped', entry.intersectionRatio < .95)
  }
}, { root: rail, threshold: .95 })

const stops = timeline.map((event, i) => {
  const stop = document.createElement('button')
  stop.className = 'stop'
  if (event.age === null) {
    stop.classList.add('concept')
    stop.setAttribute('aria-label', `${event.title}, concept`)
    stop.innerHTML = `${thumbnail(event.id)}<span>${event.label}</span>`
    markerVisibility.observe(stop)
  } else {
    stop.setAttribute('aria-label', `${event.title}, ${dateLabel(event.age)}`)
    stop.innerHTML = `${thumbnail(event.id)}${event.label}<small>${dateLabel(event.age, true)}</small>`
  }
  stop.addEventListener('click', () => navigate(i))
  rail.append(stop)
  return stop
})

const segments = eons.map((eon, i) => {
  const segment = document.createElement('button')
  const end = eons[i + 1]?.start ?? 0
  segment.style.width = (position(end) - position(eon.start)) + '%'
  segment.style.setProperty('--color', eon.color)
  segment.className = 'eon'
  segment.innerHTML = `<span>${eon.name}</span>`
  segment.title = `Jump to the ${eon.name} Eon`
  segment.setAttribute('aria-label', segment.title)
  segment.addEventListener('click', () => navigate(timeline.findIndex(event => event.age !== null && eonAt(event.age) === eon)))
  overview.append(segment)
  return segment
})

function revealStop(instant = false) {
  // A concept sits between two full-width stops, so use the actual marker location.
  const stop = stops[current]
  const centered = stop.offsetLeft + stop.offsetWidth / 2 - rail.clientWidth / 2
  // The two concepts before Earth Today shift it half a slot. Skip the
  // snap point one slot from the end, which would cut that circle in half.
  const end = rail.scrollWidth - rail.clientWidth
  const slot = stops[0].getBoundingClientRect().width
  const left = end - centered <= slot + 1 ? end : Math.min(centered, end - 2 * slot)
  rail.scrollTo({ left, behavior: instant || reduced.matches ? 'instant' : 'smooth' })
}

function showScene(id: string) {
  const image = new Image()
  image.alt = ''
  image.onload = () => {
    if (timeline[current].id !== id) return
    backdrop.dataset.id = id
    // Keep the old scene behind the new one until it has faded in.
    const old = Array.from(backdrop.children)
    backdrop.append(image)
    const removeOld = () => old.forEach(node => node.remove())
    if (old.length && !reduced.matches) {
      image.animate([{opacity: 0}, {opacity: 1}], {duration: 600, easing: 'ease-out'}).onfinish = removeOld
    } else removeOld()
    if (current < last) new Image().src = `assets/scenes/${timeline[current + 1].id}.webp`
  }
  image.src = `assets/scenes/${id}.webp`
}

function select(index: number, instant = false) {
  if (index < 0 || index > last) return
  if (current === index) {
    revealStop()
    return
  }
  current = index
  const event = timeline[index]
  const eon = event.age === null ? null : eonAt(event.age)
  const story = byId('story')
  document.documentElement.style.setProperty('--accent', eon?.color ?? 'var(--concept)')
  document.title = event.title + ' — Deep Time'
  byId('age').textContent = event.age === null ? event.topic + ' · Concept' : dateLabel(event.age)
  byId('explore-label').textContent = event.age === null ? 'Explore concept' : 'Explore event'
  byId('title').textContent = event.title
  byId('summary').textContent = event.summary
  byId('number').textContent = pad(current + 1)
  story.classList.toggle('long', event.title.length > 14)
  story.classList.toggle('multiline', event.title.length > 18)
  if (!instant && !reduced.matches) {
    story.animate([{ opacity: .1, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 380, easing: 'ease-out' })
  }
  showScene(event.id)
  button('previous').disabled = current === 0
  button('next').disabled = current === last
  if (current === last || !timer) setPlaying(false)
  byId('cursor').hidden = event.age === null
  if (event.age !== null) byId('cursor').style.left = position(event.age) + '%'
  segments.forEach((segment, i) => {
    if (eons[i] === eon) segment.setAttribute('aria-current', 'true')
    else segment.removeAttribute('aria-current')
  })
  stops.forEach((stop, i) => {
    stop.tabIndex = i === current ? 0 : -1
    if (i === current) stop.setAttribute('aria-current', 'step')
    else stop.removeAttribute('aria-current')
  })
  if (rail.contains(document.activeElement)) stops[index].focus({ preventScroll: true })
  revealStop(instant)
  if (!instant) history.replaceState(null, '', '#' + event.id)
}

function navigate(index: number) {
  setPlaying(false)
  select(index)
}

function setPlaying(play: boolean) {
  window.clearInterval(timer)
  timer = undefined
  if (play) {
    if (current === last) select(0)
    timer = window.setInterval(() => select(current + 1), 8500)
  }
  playback.title = play ? 'Pause timeline' : current === last ? 'Replay timeline' : 'Play timeline'
  playback.setAttribute('aria-label', playback.title)
  playback.querySelector('use')!.setAttribute('href', play ? '#pause' : '#play')
}

button('previous').onclick = () => navigate(current - 1)
button('next').onclick = () => navigate(current + 1)
playback.onclick = () => setPlaying(!timer)
document.addEventListener('visibilitychange', () => { if (document.hidden) setPlaying(false) })

function openPanel(markup: string) {
  setPlaying(false)
  content.innerHTML = markup
  panel.showModal()
  panel.scrollTop = 0
}

function showDetails() {
  const event = timeline[current]
  const next = timeline[current + 1]
  const details = event.age === null ? `
    <p class="kicker">${event.topic} · Concept</p>
    <h2 id="panel-title">${event.title}</h2>
    <p>${event.detail}</p>
    <img class="diagram" src="assets/${event.diagram.file}" alt="${event.diagram.description}">
    <p>${event.explanation}</p>
    <h3>${event.question}</h3><p>${event.answer}</p>
    <div class="references">${sourceLink(...event.source)}${sourceLink(...event.furtherReading)}</div>
  ` : `
    <p class="kicker">${eonAt(event.age).name} Eon · ${dateLabel(event.age)}</p>
    <h2 id="panel-title">${event.title}</h2>
    <p>${event.summary}</p><p>${event.detail}</p>
    <h3>How we know</h3><p>${event.evidence}</p>
    ${sourceLink(...event.source)}
  `
  openPanel(`${details}
    <button class="pill" id="continue">${next ? 'Next · ' + next.label : 'Return to the beginning'} ${icon('arrow')}</button>
  `)
  button('continue').onclick = () => {
    panel.close()
    navigate(next ? current + 1 : 0)
  }
}

function showIndex() {
  let rows = ''
  let group = ''
  timeline.forEach((event, i) => {
    const eon = event.age === null ? null : eonAt(event.age)
    if (eon && group !== eon.name) {
      group = eon.name
      rows += `<h3 class="group-title" style="--color:${eon.color}">${group} Eon</h3>`
    }
    rows += `<button class="entry${event.age === null ? ' concept-entry' : ''}" data-index="${i}" ${i === current ? 'aria-current="step"' : ''}>
      ${thumbnail(event.id)}${event.title}<small>${event.age === null ? 'Concept' : dateLabel(event.age, true)}</small></button>`
  })
  openPanel(`<h2 id="panel-title">Event index</h2>${rows}`)
  content.querySelectorAll<HTMLButtonElement>('.entry').forEach(entry => {
    entry.onclick = () => {
      panel.close()
      navigate(Number(entry.dataset.index))
    }
  })
}

function showAbout() {
  openPanel(`
    <h2 id="panel-title">About Deep Time</h2>
    <p>Explore ${milestones.length} milestones and ${timeline.length - milestones.length} concepts across Earth’s history. Dates are approximate, and the AI-generated illustrations imagine how these scenes might have looked.</p>
    <h3>Reading the timeline</h3>
    <p>Large circles show dated events. Smaller circles explore related concepts. Their placement suggests a reading order. B means billion, M means million and K means thousand.</p>
    <p>The colored lines show the actual share of time each eon occupies since Earth formed. The white dot marks the age of a dated event and disappears for concepts. Select an eon to visit its first featured event.</p>
    ${sourceLink('Geologic time scale', 'https://stratigraphy.org/chart/')}
    <h3>Navigation</h3>
    <p>Drag the event row to browse or swipe the scene to change events. Use the left and right arrow keys to step through time. Home and End jump to the first and last events. Press Escape to close a panel.</p>
  `)
}
button('explore').onclick = showDetails
button('index').onclick = showIndex
button('about').onclick = showAbout
panel.addEventListener('click', event => {
  if (event.target === panel) panel.close()
})

document.addEventListener('keydown', event => {
  if (panel.open || event.altKey || event.ctrlKey || event.metaKey) return
  const destinations: Record<string, number> = {
    ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: last,
  }
  if (Object.prototype.hasOwnProperty.call(destinations, event.key)) {
    event.preventDefault()
    navigate(destinations[event.key])
  }
})

// Touch scrolling uses the platform's momentum and snap behavior. Add mouse dragging.
let drag: { start: number, left: number } | undefined
rail.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button === 0) {
    drag = { start: event.clientX, left: rail.scrollLeft }
  }
})
rail.addEventListener('pointermove', event => {
  if (!drag || !event.buttons) return
  const distance = event.clientX - drag.start
  if (!rail.classList.contains('dragging') && Math.abs(distance) > 5) {
    rail.setPointerCapture(event.pointerId)
    rail.classList.add('dragging')
    setPlaying(false)
  }
  if (rail.classList.contains('dragging')) rail.scrollLeft = drag.left - distance
})
function endDrag() {
  drag = undefined
  rail.classList.remove('dragging')
}
window.addEventListener('pointerup', endDrag)
window.addEventListener('pointercancel', endDrag)

let touch: Touch | undefined
hero.addEventListener('touchstart', event => {
  touch = event.touches.length === 1 ? event.touches[0] : undefined
}, { passive: true })
hero.addEventListener('touchend', event => {
  if (!touch) return
  const end = event.changedTouches[0]
  const dx = end.clientX - touch.clientX
  if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY) * 1.5) {
    navigate(current + (dx < 0 ? 1 : -1))
  }
  touch = undefined
})

const fullscreen = button('fullscreen')
fullscreen.hidden = !document.fullscreenEnabled
fullscreen.onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
document.onfullscreenchange = () => {
  const full = !!document.fullscreenElement
  fullscreen.title = full ? 'Exit full screen' : 'Enter full screen'
  fullscreen.setAttribute('aria-label', fullscreen.title)
  fullscreen.querySelector('use')!.setAttribute('href', full ? '#collapse' : '#expand')
}
setupAudio(button('audio'))

function fromLocation() {
  if (panel.open) panel.close()
  setPlaying(false)
  select(Math.max(0, timeline.findIndex(event => '#' + event.id === location.hash)), true)
}
window.addEventListener('hashchange', fromLocation)
window.addEventListener('resize', () => revealStop(true))
fromLocation()
