// Issue #2: regression tests for the duration limit and its feedback (121 minutes).
import { describe, it, expect } from 'vitest'
import { evaluate, ROOM } from '../src/contract.js'

const run = (duration, start = '12:00', blocked = false) => evaluate({ startText: start, durationText: String(duration), blocked })
const tooLong = (n) => `Duration of ${n} minutes is too long. The maximum is 120 minutes - enter 120 or less.`
const OLD = 'Duration must be between 1 and 120 minutes.'

describe('duration feedback (Issue #1 and #2)', () => {
  it('121 minutes is rejected with INVALID_DURATION and the exact message', () => {
    expect(run(121)).toEqual({ available: false, reasonCode: 'INVALID_DURATION', message: tooLong(121) })
  })
  it('the message follows the entered value', () => {
    for (const n of [122, 150, 480]) expect(run(n).message).toBe(tooLong(n))
    expect(run(1000, '08:00').message).not.toBe(tooLong(1000)) // past start wins
  })
  it('120 minutes is still available (boundary)', () => {
    expect(run(120)).toEqual({ available: true, reasonCode: 'OK', message: 'Available: room A-204 is free from 12:00 to 14:00.' })
  })
  it('0 and negative durations keep the old message', () => {
    for (const n of [0, -5]) expect(run(n)).toMatchObject({ available: false, reasonCode: 'INVALID_DURATION', message: OLD })
  })
  it('rule order is unchanged around the new message', () => {
    expect(run(121, '12:00', true).reasonCode).toBe('BLOCKED')
    expect(run(121, '08:00').reasonCode).toBe('PAST_START')
    expect(run(121, '23:00')).toMatchObject({ reasonCode: 'OUT_OF_DAY', message: 'The booking must end by 24:00.' })
    expect(run(121, '10:30')).toMatchObject({ reasonCode: 'INVALID_DURATION', message: tooLong(121) }) // not OVERLAP
  })
  it('repeated 121-minute checks give the same answer and keep the bookings', () => {
    const before = JSON.stringify(ROOM)
    const answers = [1, 2, 3].map(() => JSON.stringify(run(121)))
    expect(new Set(answers).size).toBe(1)
    expect(JSON.stringify(ROOM)).toBe(before)
  })
})
