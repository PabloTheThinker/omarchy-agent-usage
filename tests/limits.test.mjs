import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

// Exercise the panel's actual window and counter helpers without a desktop.
const source = readFileSync(new URL('../Panel.qml', import.meta.url), 'utf8')
function helpers(first, next) {
  const start = source.indexOf('  function ' + first + '(')
  const end = source.indexOf('  function ' + next + '(', start)
  assert.ok(start >= 0 && end > start)
  return source.slice(start, end)
}
const { shortWindow, windowOfKind, fillCounter } = new Function('root', [
  helpers('clamp', 'alpha'),
  helpers('windowIsLong', 'resetMsFor'),
  helpers('windowKind', 'limitSegments'),
  helpers('fillCounter', 'windowsFullNote'),
  'return { shortWindow, windowOfKind, fillCounter }'
].join('\n'))({ nowMs: Date.now() })

test('monthly Codex records stay out of both averages', () => {
  const session = { limits: [{ label: 'Session (5-hour)', percent: 0.3 }] }
  for (const label of ['720h window', '672h window', '40321m window', '30-day']) {
    const codex = { limits: [{ label, percent: 0.9 }] }
    const now = [codex, session].map(shortWindow).filter(Boolean)
    assert.equal(fillCounter(now).total, 30, label)
    assert.equal(windowOfKind(codex, 'Weekly'), null)
    assert.equal(windowOfKind(codex, 'Monthly').percent, 0.9)
  }
})

test('session and weekly windows remain separate', () => {
  const account = { limits: [{ label: '5h window', percent: 0.2 }, { label: 'Weekly', percent: 0.7 }] }
  assert.equal(shortWindow(account).percent, 0.2)
  assert.equal(windowOfKind(account, 'Weekly').percent, 0.7)
})

test('half points round up while nearby smaller values round down', () => {
  const counter = percent => fillCounter([{ percent: 0 }, { percent }])
  assert.equal(counter(0.29).total, 15)
  assert.deepEqual(counter(0.29).parts.map(part => part.points), [0, 15])
  assert.equal(counter(0.2899).total, 14)
})
