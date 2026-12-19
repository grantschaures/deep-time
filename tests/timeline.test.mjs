import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dateLabel, earthAge, eonAt, eons, milestones, position, timeline } from '../src/history.ts'

test('events run from formation to today, with unique URL fragments', () => {
  assert.equal(milestones[0].age, earthAge)
  assert.equal(milestones.at(-1).age, 0)
  assert.equal(new Set(timeline.map(m => m.id)).size, timeline.length)
  for (const [i, event] of milestones.entries()) {
    assert.match(event.id, /^[a-z0-9-]+$/)
    if (i) assert.ok(event.age < milestones[i - 1].age)
  }
})

test('every pair of successive dated events has a concept between them', () => {
  for (const [i, event] of timeline.entries()) {
    const next = timeline[i + 1]
    if (event.age !== null && next) {
      assert.equal(next.age, null, `Missing concept between ${event.id} and ${next.id}`)
    }
  }
})

test('abiogenesis is an undated concept between the oceans and microbial reefs', () => {
  const index = timeline.findIndex(item => item.id === 'abiogenesis')
  assert.equal(timeline[index - 1].id, 'oceans')
  assert.equal(timeline[index].age, null)
  assert.equal(timeline[index + 1].id, 'reefs')
  assert.ok(!milestones.includes(timeline[index]))
})

test('the human history concepts surround Earth today in reading order', () => {
  const ending = timeline.slice(timeline.findIndex(item => item.id === 'humans'))
  assert.deepEqual(ending.map(item => item.id), ['humans', 'fire', 'writing', 'present', 'ai'])
  assert.deepEqual(ending.map(item => item.age), [0.3, null, null, 0, null])
  assert.equal(new Set(ending.map(item => item.diagram?.file).filter(Boolean)).size, 3)
})

test('each stop has text, a reference, a scene and a preview', () => {
  for (const event of timeline) {
    const { id, title, label, summary, detail, source } = event
    const extra = event.age === null
      ? [event.topic, event.explanation, event.question, event.answer, event.diagram.description]
      : [event.evidence]
    if (event.age === null) {
      assert.ok(existsSync(`assets/${event.diagram.file}`))
      assert.equal(new URL(event.furtherReading[1]).protocol, 'https:')
    }
    for (const line of [title, label, summary, detail, ...extra, ...source]) {
      assert.ok(line.trim(), id)
    }
    assert.equal(new URL(source[1]).protocol, 'https:')
    for (const folder of ['scenes', 'thumbs']) {
      assert.ok(existsSync(`assets/${folder}/${id}.webp`), id)
    }
  }
})

test('every eon has a destination and starts on its declared boundary', () => {
  for (const [i, eon] of eons.entries()) {
    assert.equal(eonAt(eon.start), eon)
    assert.ok(milestones.some(m => eonAt(m.age) === eon))
    if (i) assert.equal(eonAt(eon.start + .01), eons[i - 1])
  }
  assert.equal(eonAt(0).name, 'Phanerozoic')
})

test('time scale is linear and the labels distinguish orders of magnitude', () => {
  assert.equal(position(earthAge), 0)
  assert.equal(position(earthAge / 2), 50)
  assert.equal(position(0), 100)
  assert.equal(dateLabel(4540), '4.54 billion years ago')
  assert.equal(dateLabel(520), '520 million years ago')
  assert.equal(dateLabel(.3), '300,000 years ago')
  assert.equal(dateLabel(.3, true), '300K years ago')
  assert.equal(dateLabel(0), 'Present day')
})
