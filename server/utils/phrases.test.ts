import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PHRASES, SITUATIONS, searchPhrases } from './phrases.ts'

const english = (args: Parameters<typeof searchPhrases>[0]) => searchPhrases(args).map(phrase => phrase.english)

test('lists every phrase when nothing is asked', () => {
  assert.equal(searchPhrases().length, PHRASES.length)
})

test('finds a phrase by its English, roman or Urdu words', () => {
  assert.deepEqual(english({ query: 'I need a doctor' }), ['I need a doctor'])
  assert.deepEqual(english({ query: 'khuda hafiz' }), ['Goodbye'])
  assert.deepEqual(english({ query: 'خدا حافظ' }), ['Goodbye'])
})

test('puts the closest match first', () => {
  assert.equal(english({ query: 'how do I say thank you' })[0], 'Thank you')
  assert.equal(english({ query: 'how are you' })[0], 'How are you?')
})

test('keeps to the situation it is given', () => {
  assert.deepEqual(english({ query: 'thank you', situation: 'Everyday' }), ['Thank you'])
  assert.ok(searchPhrases({ situation: 'Food' }).every(phrase => phrase.situation === 'Food'))
})

test('matches whole words only', () => {
  assert.deepEqual(english({ query: 'no' }), ['No'])
})

test('returns nothing for a phrase the book does not have', () => {
  assert.deepEqual(searchPhrases({ query: 'submarine' }), [])
})

test('every situation has phrases', () => {
  for (const situation of SITUATIONS) {
    assert.ok(searchPhrases({ situation }).length > 0, situation)
  }
})
