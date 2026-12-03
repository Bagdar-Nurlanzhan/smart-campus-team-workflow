// Issue #2: regression tests for the duration limit and its feedback (121 minutes).
import { describe, it, expect } from 'vitest'
import { evaluate, ROOM } from '../src/contract.js'

const run = (duration) => evaluate({ startText: '12:00', durationText: String(duration), blocked: false })

describe('duration feedback (Issue #1 and #2)', () => {
  it('121 minutes is rejected with INVALID_DURATION', () => {
    expect(run(121)).toMatchObject({ available: false, reasonCode: 'INVALID_DURATION' })
  })
  it('121 minutes message names the entered value and the maximum', () => {
    const { message } = run(121)
    expect(message).toContain('121')
    expect(message).toContain('120')
    expect(message).toMatch(/too long/i)
  })
  it('120 minutes is still available (boundary)', () => {
    expect(run(120)).toMatchObject({ available: true, reasonCode: 'OK' })
  })
  it('0 minutes keeps the old message', () => {
    expect(run(0)).toMatchObject({ available: false, reasonCode: 'INVALID_DURATION', message: 'Duration must be between 1 and 120 minutes.' })
  })
  it('checking 121 minutes does not change the bookings', () => {
    run(121)
    expect(ROOM.bookings).toEqual([[600, 660]])
  })
})
