<template>
  <view class="mc" :class="{ premium }">
    <view class="sky"><view class="ring"></view></view>
    <view class="person">
      <image class="portrait" :src="visitor ? art.crown : (profile.avatar || art.avatar)" mode="aspectFill" />
      <view class="grow">
        <view class="username">{{ visitor ? '登录会员' : profile.name }}</view>
        <view class="member-no">{{ visitor ? '登录后查看会员礼遇' : 'ID  ' + profile.id }}</view>
      </view>
      <button class="edit" @click="choose('profile')">{{ visitor ? '去登录' : (premium ? '编辑资料' : '修改资料') }}  ›</button>
    </view>
    <view class="wallet">
      <view class="assets">
        <button v-for="a in assets" :key="a.key" class="asset" :disabled="a.disabled" @click="choose(a.key)">
          <view class="number" :class="{ compact: String(a.value).length > 5 }">{{ a.value }}<text v-if="a.value !== '—'" class="unit">{{ a.unit }}</text></view>
          <view class="tag">{{ a.label }}</view>
        </button>
      </view>
      <view class="tier">
        <image v-if="premium" class="tower" :src="art.tower" mode="aspectFit" />
        <view class="grow">
          <view v-if="premium" class="eyebrow">✦  PRESTIGE PRIVILEGES</view>
          <view class="rank">
            <image v-if="!premium" class="crown" :src="art.crown" mode="aspectFit" />
            <text>{{ visitor ? '会员礼遇' : profile.level + (premium ? '' : '尊享') }}</text>
            <text v-if="!visitor && profile.discount" class="badge">{{ profile.discount }}折{{ premium ? '礼遇' : '特惠' }}</text>
          </view>
          <view class="caption">{{ visitor ? '查看会员等级与专属权益' : (profile.benefit || '查看我的会员权益') }}</view>
        </view>
        <button class="tier-btn" @click="choose('upgrade')">{{ visitor ? '去登录' : (premium ? '升级权益' : '升级会员') }}  ›</button>
      </view>
    </view>
    <view class="panel">
      <view class="row"><text class="head">我的订单</text><button class="more" @click="choose('orders')">查看全部订单  ›</button></view>
      <view class="orders">
        <button v-for="o in menu.orders" :key="o.key" class="order" @click="choose(o.key)">
          <view class="disc" :class="o.key"><image class="icon" :src="art[o.key]" mode="aspectFit" /></view>
          <text>{{ o.label }}</text>
        </button>
      </view>
    </view>
    <view v-if="premium || features.checkin" :class="premium ? 'panel' : 'strip-wrap'">
      <view v-if="premium" class="row"><text class="head">尊享礼遇</text><text class="more">会员专享福利</text></view>
      <button v-if="features.checkin" class="signin" @click="choose('checkin')">
        <view class="stamp"><image class="icon" :src="art.checkin" mode="aspectFit" /><view v-if="!signed" class="dot"></view></view>
        <view class="grow"><view class="strong">每日签到</view><view class="sub">{{ signed ? '今日已完成签到，明日再来' : '打卡领积分，兑房兑好礼' }}</view></view>
        <text class="status" :class="{ done: signed }">{{ signed ? '已签到' : '去签到' }}</text>
      </button>
      <view v-if="premium" class="benefits">
        <button v-for="item in menu.perks" :key="item.key" class="perk" @click="choose(item.key)">
          <image class="icon" :src="art[item.key]" mode="aspectFit" />
          <view class="grow"><view class="strong">{{ item.label }}</view><view class="sub">{{ item.hint }}</view></view>
          <text class="chev">›</text>
        </button>
      </view>
    </view>
    <view class="panel">
      <view class="row"><text class="head">{{ premium ? '专属服务' : '服务与工具' }}</text><text v-if="!premium" class="more">贴心礼宾服务</text></view>
      <view class="tools">
        <button v-for="item in grid" :key="item.key" class="tool" @click="choose(item.key)">
          <image class="icon" :src="art[item.key]" mode="aspectFit" />
          <text>{{ item.label }}</text>
        </button>
      </view>
    </view>
  </view>
</template>
<script setup>
import { computed } from 'vue'
import { art } from './art.js'
import { memberMenu, memberAssets } from './menu.js'

const props = defineProps({
  skin: { type: Number, default: 1 },
  mode: { type: String, default: 'chain' },
  role: { type: String, default: 'guest' },
  features: { type: Object, default: () => ({}) },
  profile: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['select'])
const premium = computed(() => props.skin === 2)
const visitor = computed(() => props.role === 'guest')
const signed = computed(() => !visitor.value && props.profile.signed)
const assets = computed(() => memberAssets(props.profile, props.features, visitor.value))
const menu = computed(() => memberMenu(props.mode, props.role, props.features))
const grid = computed(() => premium.value ? menu.value.tools : [...menu.value.perks, ...menu.value.tools])

function choose(key) {
  const needsLogin = visitor.value && !['phone','chat','join'].includes(key)
  emit('select', needsLogin ? 'login' : key)
}
</script>
<style scoped>
.mc{position:relative;isolation:isolate;color:#1c2a30;background:#f3f6f6;padding:0 14px 18px;line-height:1.45;font-size:14px;text-align:left}
.mc button{display:block;font:inherit;font-size:inherit;line-height:inherit;color:inherit;background:none;text-align:inherit;padding:0;margin:0;border:0;border-radius:0;overflow:visible;cursor:pointer;white-space:normal}
.mc button::after{border:none}
.mc button:active{opacity:.74}
.mc button[disabled]{cursor:default;opacity:1}
.sky{position:absolute;z-index:-1;inset:0 0 auto;height:153px;background:radial-gradient(ellipse at 88% 0,#85c5a577,transparent 58%),linear-gradient(155deg,#258a75,#217665 56%,#1c6057);border-radius:0 0 22px 22px;overflow:hidden}
.ring{position:absolute;width:360px;height:188px;right:-140px;top:-96px;border:1px solid #ffffff32;border-radius:100%;transform:rotate(-28deg);box-shadow:0 0 0 18px #ffffff09,0 0 0 44px #ffffff08}
.premium .sky{height:192px;background:radial-gradient(ellipse at top right,#426b6880,transparent 63%),linear-gradient(148deg,#1d5149,#123d39 54%,#0b2627)}
.person,.row,.rank,.tier,.assets,.orders,.mc .perk,.mc .signin{display:flex;align-items:center}
.person{padding:15px 2px;color:white;gap:12px}
.portrait{width:52px;height:52px;background:#ecf6f1;border:2px solid white;box-shadow:0 3px 10px #092d2a22;box-sizing:border-box;border-radius:50%;flex:none}
.premium .portrait{border-color:#f6dfb2}
.grow{min-width:0;flex:1;position:relative}
.username{font-size:18px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.member-no{font-size:11px;letter-spacing:.5px;color:#ffffffe0;margin-top:3px}
.mc .edit{font-size:11px;color:white;background:#ffffff19;border:1px solid #ffffff44;border-radius:40px;padding:5px 10px}
.wallet,.panel,.strip-wrap{border-radius:15px;background:white;box-shadow:0 4px 16px #1737360b;overflow:hidden}
.wallet{display:flex;flex-direction:column}
.assets{padding:15px 6px}
.mc .asset{flex:1;text-align:center;min-width:0;position:relative;overflow-wrap:anywhere}
.asset+.asset:before{position:absolute;top:25%;left:0;content:'';height:50%;width:1px;background:#e7ebea}
.number{font:650 21px/1.25 -apple-system,BlinkMacSystemFont,Arial,sans-serif;color:#172826;letter-spacing:-.35px}
.number.compact{font-size:15px}
.unit{font-size:10px;margin-left:2px;font-weight:400}
.tag,.mc .more{font-size:11.5px;color:#697678}
.tag{margin-top:4px}
.tier{position:relative;background:linear-gradient(112deg,#fdf8ee,#f6ead2);color:#72502c;gap:5px;padding:13px 15px}
.crown{width:18px;height:18px;flex:none}
.rank{font-weight:650;font-size:14px;gap:5px;flex-wrap:wrap}
.badge{font-size:10px;color:#88591f;font-weight:500;padding:2px 7px;border-radius:12px;background:#f0ddbb}
.caption{margin-top:4px;font-size:11px;color:#886638}
.mc .tier-btn,.mc .status{background:linear-gradient(135deg,#288672,#15604f);color:white;font-size:11.5px;font-weight:550;border-radius:26px;padding:7px 13px;position:relative;flex:none}
.premium .tier{order:-1;background:linear-gradient(124deg,#fffcf5,#f5e5c6 77%,#eed8b5);padding:16px 15px 14px;color:#50361c}
.premium .rank{font-size:19px}
.tower{position:absolute;bottom:0;right:0;width:46%;height:94px;opacity:.66}
.eyebrow{font:600 9px/1.5 Arial,sans-serif;letter-spacing:1.4px;color:#967034;margin-bottom:4px}
.premium .assets{padding:13px 7px;background:linear-gradient(#fffaf1,#fff)}
.premium .number{color:#473521}
.premium .tier-btn{background:linear-gradient(135deg,#245950,#112e2e)}
.panel,.strip-wrap{margin-top:12px}
.panel{padding:14px 13px 16px}
.row{justify-content:space-between;margin-bottom:14px}
.head{font-size:15.5px;font-weight:650}
.mc .order,.mc .tool{text-align:center;font-size:12px;line-height:17px}
.mc .order{flex:1}
.disc,.stamp{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#e8f6f0;position:relative}
.disc{margin:0 auto 7px}
.disc.shop{background:#fff4e0}.disc.activity{background:#edf3fc}.disc.recharge{background:#fbf1ed}
.icon{width:24px;height:24px;display:block;flex:none}
.premium .disc{border-radius:12px}
.tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:19px}
.tool .icon{margin:0 auto 7px}
.mc .signin{background:linear-gradient(110deg,#fff,#f1faf5);padding:13px 15px;gap:11px;width:100%;border-radius:12px;box-sizing:border-box}
.stamp{border-radius:12px;width:38px;height:38px}
.dot{position:absolute;width:6px;height:6px;border:1px solid white;background:#e47148;right:2px;top:1px;border-radius:50%}
.mc .status{background:#1b7462;padding:6px 14px}
.mc .done{background:#deece6;color:#306850}
.strong{font-size:13px;font-weight:650}
.sub{font-size:11px;color:#687778;margin-top:3px}
.premium .signin{padding:11px;background:#edf6f2;margin-bottom:10px;gap:8px}
.premium .stamp{background:#fff;width:34px;height:34px}
.benefits{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mc .perk{padding:11px 9px;background:#f6f8f8;border-radius:11px;gap:8px}
.perk .icon{width:23px;height:23px}
.chev{font-size:16px;color:#879693}
@media(max-width:360px){.mc{padding:0 10px 14px}.panel{padding:13px 8px}.tier,.premium .tier{padding:12px 10px}.mc .perk{gap:5px;padding:10px 7px}.chev{display:none}.mc .tool{font-size:11px}.mc .tier-btn,.mc .status{padding:6px 10px}.sub,.caption{font-size:10px}.rank{gap:3px}.badge{padding:2px 4px}}
</style>
