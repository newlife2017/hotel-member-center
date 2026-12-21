import assert from 'node:assert/strict'
import { memberMenu, memberAssets } from '../components/shoubian-member-center/menu.js'
import { accounts, switches } from '../pages/index/sample.js'

const all = Object.fromEntries(switches.map(x => [x.key, true]))
function tools(mode, role) {
  return memberMenu(mode, role, all).tools.map(x => x.key)
}
assert.ok(!tools('chain', 'member').includes('join'))
assert.ok(tools('market', 'member').includes('join'))
assert.ok(!tools('market', 'member').includes('manage'))
assert.ok(tools('market', 'store').includes('manage'))
assert.ok(tools('chain', 'cleaner').includes('clean'))
assert.ok(!tools('chain', 'cleaner').includes('manage'))
const profile = accounts().member
const off = { ...all, recharge: false }
assert.ok(memberAssets(profile, all, true).every(x => x.value === '—'))
assert.ok(!memberMenu('market', 'member', off).orders.some(x => x.key === 'recharge'))
const balance = memberAssets(profile, off, false).find(x => x.key === 'balance')
assert.equal(balance.value, 128)
assert.ok(balance.disabled)
console.log('入驻、角色、访客、关闭充值与保留余额通过')
