import assert from 'node:assert/strict'
import test from 'node:test'
import { services, tiers, priceLabel } from '../src/storefront/catalogue.ts'

test('six distinct services and three ordered tiers', () => {
  assert.equal(services.length, 6)
  assert.equal(new Set(services.map(s => s.slug)).size, 6)
  assert.deepEqual(tiers, ['Starter', 'Professional', 'Custom'])
})

for (const service of services) {
  test(service.slug + ' has complete descriptions and ascending whole-dollar offers', () => {
    for (const key of ['title', 'description', 'starterScope']) assert.ok(service[key].trim())
    let last = 0
    for (const tier of tiers) {
      const cents = service.prices[tier]
      if (cents === null) {
        assert.equal(tier, 'Custom')
        assert.equal(priceLabel(service, tier), 'By quote')
      } else {
        assert.ok(Number.isSafeInteger(cents) && cents > last && cents % 100 === 0)
        assert.equal(priceLabel(service, tier), 'From $' + (cents / 100).toLocaleString('en-CA'))
        last = cents
      }
    }
  })
}
test('only custom software needs a bespoke quote', () => {
  assert.deepEqual(services.filter(s => s.prices.Custom === null).map(s => s.slug), ['software'])
})
