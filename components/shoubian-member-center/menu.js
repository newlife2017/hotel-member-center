// 开关仅控制展示。服务端需按当前账号另行校验每次操作。
export function memberMenu(mode, role, features = {}) {
  const orders = [['hotel', '酒店订单']]
  if (features.shop) orders.push(['shop', '商城订单'])
  if (features.activity) orders.push(['activity', '活动门票'])
  if (features.recharge) orders.push(['recharge', '在线充值'])

  const perks = []
  if (features.mall) perks.push(['mall', '积分商城', '积分兑好礼'])
  perks.push(['points', '我的积分', '查看积分明细'], ['claim', '领优惠券', '查看可领券'], ['coupons', '我的卡券', '查看适用门店'])

  const tools = [['phone', '电话客服'], ['chat', '在线客服']]
  if (features.promote) tools.push(['promote', '推广中心'])
  if (mode === 'market' && features.join) tools.push(['join', '我要入驻'])
  if (role === 'store') tools.push(['manage', '管理门店'])
  if (role === 'platform') tools.push(['platform', mode === 'chain' ? '总部管理' : '平台管理'])
  if (role === 'cleaner') tools.push(['clean', '保洁控制台'])
  const map = rows => rows.map(([key, label, hint]) => ({ key, label, hint }))
  return { orders: map(orders), perks: map(perks), tools: map(tools) }
}

export function memberAssets(profile, features, visitor) {
  const list = [
    ['coupons', '优惠券', '张', profile.coupons],
    ['balance', '余额', '元', profile.balance],
    ['points', '积分', '', profile.points]
  ]
  if (features.stay) list.push(['hours', '住宿时长', '时', profile.hours])
  return list.map(([key, label, unit, value]) => ({
    key, label, unit, value: visitor ? '—' : (value ?? '—'),
    disabled: key === 'balance' && !features.recharge
  }))
}
