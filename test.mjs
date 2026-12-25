import assert from 'node:assert/strict'
import { normalizeGsm, parsePlate, validateIban, validateTc } from './index.mjs'

assert.equal(validateTc('10000000146').valid, true)
assert.equal(validateTc('12345678901').valid, false)

const ibanRes = validateIban('TR33 0006 1005 1978 6457 8413 26')
assert.equal(ibanRes.valid, true)
assert.equal(ibanRes.country, 'TR')

const plateRes = parsePlate('34abc123')
assert.equal(plateRes.valid, true)
assert.equal(plateRes.city, 'İstanbul')

const gsmRes = normalizeGsm('+90 532 123 45 67')
assert.equal(gsmRes.valid, true)
assert.equal(gsmRes.e164, '+905321234567')

console.log('ALL TESTS PASSED')
