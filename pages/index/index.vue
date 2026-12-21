<template>
  <view class="demo">
    <view class="settings">
      <view class="bar">
        <text class="sample">模拟数据</text>
        <button class="reset" @click="reset">↺  重置</button>
      </view>
      <view class="segments">
        <button v-for="(title,index) in ['轻奢经典','尊享权益']" :key="title"
          :class="{ selected: skin === index + 1 }" @click="skin = index + 1">{{ title }}</button>
      </view>
      <view class="segments modes">
        <button :class="{ selected: mode === 'chain' }" @click="mode = 'chain'">连锁自营</button>
        <button :class="{ selected: mode === 'market' }" @click="mode = 'market'">多商户平台</button>
      </view>
      <view class="choice">
        <button v-for="r in roles" :key="r.key" :class="{ on: role === r.key }" @click="role = r.key">{{ r.name }}</button>
      </view>
      <button class="disclose" @click="expanded = !expanded">
        <text>业务开关</text><text>{{ expanded ? '收起  −' : '展开  ＋' }}</text>
      </button>
      <view v-if="expanded" class="options">
        <button v-for="f in options" :key="f.key" :class="{ enabled: features[f.key] }" @click="features[f.key] = !features[f.key]">
          <text>{{ f.name }}</text><view class="track"><view class="thumb"></view></view>
        </button>
      </view>
      <view class="explain">{{ explanation }}</view>
    </view>
    <view class="preview">
      <view class="nav" :class="{ dark: skin === 2 }">会员中心</view>
      <shoubian-member-center :skin="skin" :profile="current" :features="features" :role="role" :mode="mode" @select="choose" />
    </view>
    <view v-if="popup" class="mask" @click="popup = null">
      <view class="dialog" @click.stop>
        <view class="topic">{{ popup.title }}</view>
        <view class="message">{{ popup.message }}</view>
        <button class="close" @click="accept">{{ popup.login ? '模拟会员登录' : '知道了' }}</button>
        <button v-if="popup.login" class="cancel" @click="popup = null">暂不登录</button>
      </view>
    </view>
  </view>
</template>
<script setup>
import { computed, ref } from 'vue'
import { roles, accounts, switches, describe } from './sample.js'
const skin = ref(1)
const mode = ref('market')
const role = ref('member')
const features = ref({})
const users = ref({})
const expanded = ref(false)
const popup = ref(null)
const current = computed(() => users.value[role.value] || {})
const options = computed(() => switches.filter(item => item.key !== 'join' || mode.value === 'market'))
const explanation = computed(() => {
  if (role.value === 'guest') return '访客看不到会员资产。点酒店订单试试登录。'
  if (role.value === 'store') return '在服务区点「管理门店」，查看这位店员能管哪家店。'
  if (role.value === 'cleaner') return '保洁员从服务区进「保洁控制台」，没有门店管理入口。'
  if (role.value === 'platform') return mode.value === 'market' ? '服务区增加「平台管理」，可以查看入驻申请示例。' : '服务区增加「总部管理」，可以查看两家自营店。'
  if (!features.value.recharge) return '在线充值已关闭，原来的余额仍保留在资产栏。'
  return mode.value === 'market' ? (features.value.join ? '服务区有「我要入驻」。切到连锁自营，看看这个入口还在不在。' : '入驻入口已关闭，其他服务照常显示。') : '这里是两家自营店。切到多商户平台，可按需打开入驻入口。'
})

function reset() {
  mode.value = 'market'
  role.value = 'member'
  skin.value = 1
  expanded.value = false
  popup.value = null
  users.value = accounts()
  features.value = Object.fromEntries(switches.map(i => [i.key, true]))
}
function choose(key) {
  const p = current.value
  if (key === 'checkin' && !p.signed) {
    p.signed = true
    p.points += 5
    popup.value = { title: '签到成功  +5 积分', message: '现在有 ' + p.points + ' 积分。切换样式后，今天的签到记录仍然保留。' }
    return
  }
  popup.value = describe(key, p, mode.value, features.value)
}
function accept() {
  if (popup.value.login) role.value = 'member'
  popup.value = null
}
reset()
</script>
<style scoped>
.demo{font-size:14px;color:#1b3735;line-height:1.5;background:#f3f6f6;min-height:100vh}
.settings,.dialog{background:white;padding:12px 16px}
.bar,.segments,.choice,.settings .disclose,.options button{display:flex;align-items:center;justify-content:space-between}
.settings button,.dialog button{appearance:none;margin:0;border:none;font:inherit;line-height:1.5;color:inherit;background:none;border-radius:0;padding:0;cursor:pointer}
.settings button::after,.dialog button::after{border:0}
.sample{color:#667a78;font-size:12px}
.sample:before{content:'';display:inline-block;width:7px;height:7px;border-radius:100%;margin-right:6px;background:#c3995c}
.settings .reset{font-size:13px;color:#176757}
.segments{margin-top:9px;border-radius:10px;padding:3px;background:#edf2f1;gap:3px}
.segments button{flex:1;text-align:center;border-radius:8px;padding:7px 0;color:#516864;font-weight:550}
.segments .selected{color:white;background:#196958;box-shadow:0 2px 5px #16483925}
.modes .selected{background:#fff;color:#195b50}
.choice{margin:11px 0;gap:3px}
.choice button{padding:4px 0;font-size:12px;flex:1;border-radius:7px;white-space:nowrap}
.choice .on{background:#e1f3ed;font-weight:bold;color:#145d4d}
.settings .disclose{width:100%;font-size:13px;padding:8px 0 4px;border-top:1px solid #e5eceb}
.options{display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;padding:11px 0 8px}
.options button{font-size:13px}
.track{border-radius:16px;background:#c8d2d0;padding:3px;width:31px;box-sizing:border-box}
.thumb{height:13px;width:13px;border-radius:100%;background:white;transition:transform .2s}
.enabled .track{background:#19705e}
.enabled .thumb{transform:translateX(12px)}
.explain{font-size:12px;color:#516762;margin-top:6px;line-height:1.6}
.nav{text-align:center;font-size:16px;font-weight:600;letter-spacing:.7px;color:white;padding:14px 0 3px;background:linear-gradient(105deg,#258a75,#529e89)}
.nav.dark{background:linear-gradient(115deg,#1c5149,#28504e)}
.mask{position:fixed;inset:0;background:#03272273;display:flex;align-items:center;justify-content:center;z-index:20;padding:18px;backdrop-filter:blur(3px)}
.dialog{padding:24px;width:290px;border-radius:20px;box-sizing:border-box}
.topic{font-size:18px;font-weight:bold}
.message{margin:12px 0 20px;white-space:pre-line;line-height:1.8;color:#47605c}
.dialog .close,.dialog .cancel{width:100%;background:#166656;color:white;padding:10px;border-radius:10px}
.dialog .cancel{background:white;color:#526965;padding-bottom:0}
@media(min-width:760px){
  .demo{display:flex;align-items:flex-start;justify-content:center;gap:48px;min-height:0;background:transparent}
  .settings{flex:1;max-width:420px;border-radius:20px;padding:22px 25px;box-shadow:0 8px 32px #143b3408;border:1px solid #dfe8e5}
  .preview{width:384px;max-width:49%;flex:none;border:5px solid #fff;box-shadow:0 18px 44px #0f373622,0 0 0 1px #dbe6e2;border-radius:27px;overflow:hidden}
  .segments{margin:18px 0}
  .segments button{padding:10px 0}
  .choice{margin:18px 0}
  .choice button{padding:7px 0;font-size:13px}
  .settings .disclose{padding-top:16px;font-size:14px}
  .explain{font-size:13px;margin-top:15px}
}
</style>
