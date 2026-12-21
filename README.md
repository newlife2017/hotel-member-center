# 多店酒店小程序会员中心 · uni-app / Vue 3

[手边酒店](https://www.shoubianjiudian.com/) 的独立前端示例。连锁自营的会员页上，要不要留「我要入驻」？门店员工和保洁员登录后，各自能看到哪些入口？下载后用模拟账号就能试。

<img src="preview.png" width="440" alt="多店会员中心布局预览">

[在线切换两套会员中心](https://www.shoubianjiudian.com/tool/hotel-member-center/)

## 先试两套布局

用 HBuilderX 打开含 `pages.json` 的目录，选择「运行到浏览器」。无需配置接口。初始页面选中「轻奢经典」「多商户平台」「会员」。

1. 点「每日签到」，积分从 520 变成 525。切到「尊享权益」，等级卡移到资产栏上方，积分商城和卡券归到「尊享礼遇」。再点签到，积分仍是 525。
2. 切到「连锁自营」，服务区的「我要入驻」消失。切回「多商户平台」，展开「业务开关」，关闭「商家入驻」也能隐藏这个入口。
3. 选「门店员工」，点「管理门店」，示例只展示湖畔店。换成「保洁员」，从「保洁控制台」看 302 的待清扫提示。

「重置」会恢复所有示例数据。演示只在页面内模拟登录、签到和查看订单，刷新后不保留记录。

## 接到自己的页面

把 `components/shoubian-member-center` 整个目录复制到工程的 `components` 下，CLI 项目放在 `src/components`。保留同目录的 `menu.js` 和 `art.js`，默认 easycom 配置即可识别。

```vue
<template>
  <shoubian-member-center :skin="2" mode="market" role="member"
    :profile="profile" :features="features" @select="onSelect" />
</template>

<script setup>
import { reactive } from 'vue'

const profile = reactive({
  id: 'M10086', name: '林小满', level: '金卡会员',
  balance: 128, coupons: 3, points: 520, signed: false
})
const features = { checkin: true, join: true, mall: true }

function onSelect(key) {
  if (key === 'checkin' && !profile.signed) {
    profile.signed = true
    profile.points += 5
  }
  console.log(key)
}
</script>
```

这里只演示本地签到，其他点击会打印入口名。比如点「我要入驻」会收到字符串 `join`。把 `mode` 改成 `chain`，即使 `join` 还开着也不会显示这个按钮。

| 参数 | 用法 |
| --- | --- |
| `skin` | 数字，默认 `1` 轻奢经典，`2` 尊享权益。注意用 `:skin="2"` 传数字。 |
| `mode` | 默认 `chain` 连锁自营，`market` 多商户平台。 |
| `role` | 默认 `guest` 访客。其他值为 `member` 会员、`store` 门店员工、`platform` 管理员、`cleaner` 保洁员。 |
| `profile` | 当前账号的资料与资产，见上例。还可传 `avatar` 头像、`benefit` 权益说明、`discount` 折扣数字和 `hours` 住宿时长。 |
| `features` | 布尔开关，未传的默认关。可用 `checkin` 签到、`mall` 积分商城、`join` 商家入驻、`stay` 住宿时长、`recharge` 在线充值、`shop` 商城订单、`activity` 活动门票、`promote` 推广中心。 |

访客点「酒店订单」会收到 `login`，电话客服、在线客服和可见的入驻入口仍回传各自的事件。关闭 `recharge` 时余额保留，点击余额不会发出事件。完整的事件处理在 [示例页面](pages/index/index.vue) 和 [模拟数据](pages/index/sample.js) 里。

正式项目中，登录、加积分和门店权限由服务端核验。页面切换角色只用于演示入口变化。

## 兼容与许可

uni-app 编译器 5.34，Vue 3。H5 已在浏览器试用，微信小程序已编译，未做真机测试。

[MIT 许可](LICENSE)仅覆盖这份独立示例源码和随附自绘图标、插画。使用时保留版权和许可声明。手边酒店商业系统和品牌标识不在许可范围内。

使用 Node.js 22.12 或更高版本，可在项目目录运行 `node tests/menu.mjs` 检查入口和余额。
