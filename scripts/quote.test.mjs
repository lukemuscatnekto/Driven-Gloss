import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estimate } from '../src/pricing.ts'

for (const [service, extras, seats, expected] of [
  ['mini-detail', [], 1, '€35'],
  ['full-detail', [], 1, '€55'],
  ['deep-detail', ['headlight-restoration'], 1, '€120'],
  ['deep-detail', ['seat-shampoo', 'carpet-mat-shampoo', 'headlight-restoration'], 3, '€120'],
  ['stage-1', ['clay-bar-wax-protection'], 1, '€240'],
  ['stage-2', ['headlight-restoration'], 1, 'Price on quotation'],
  ['sealant', [], 1, 'Price on quotation'],
  ['seat-shampoo', ['seat-shampoo'], 3, '€30'],
  ['mini-detail', ['pet-hair-removal', 'carpet-mat-shampoo', 'seat-shampoo'], 3, '€100'],
  ['advice', [], 1, 'Price on quotation'],
]) {
  test([service, ...extras].join(' + ') + ' = ' + expected, () => {
    assert.equal(estimate(service, extras, seats).price, expected)
  })
}
