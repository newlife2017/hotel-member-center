export const roles = [
  { key: 'guest', name: '访客' }, { key: 'member', name: '会员' },
  { key: 'store', name: '门店员工' }, { key: 'platform', name: '管理员' },
  { key: 'cleaner', name: '保洁员' }
]
export const switches = [
  ['recharge', '在线充值'], ['stay', '住宿时长'], ['mall', '积分商城'], ['checkin', '每日签到'],
  ['shop', '商城订单'], ['activity', '活动门票'], ['promote', '推广中心'], ['join', '商家入驻']
].map(([key, name]) => ({ key, name }))

export function accounts() {
  const staff = { balance: 0, points: 0, coupons: 0, hours: 0, level: '普通会员', signed: false }
  return {
    member: { name: '林小满', id: 'M10086', level: '金卡会员', discount: 9, benefit: '官方直订享 9 折 · 延迟退房',
      balance: 128, points: 520, coupons: 3, hours: 24, signed: false },
    store: { ...staff, name: '湖畔店 · 小乔', id: 'S0201' },
    platform: { ...staff, name: '运营 · 小宁', id: 'P0601' },
    cleaner: { ...staff, name: '客房部 · 小周', id: 'C0501' }
  }
}

// 只返回本地示例内容，不发请求、不拨号、不提交订单。
export function describe(key, p, mode, features) {
  const market = mode === 'market'
  const tickets = market ? '平台券 1 张 · 两店适用\n湖畔店券 2 张 · 限湖畔店' : '品牌券 3 张 · 两家自营店均可使用'
  const history = p.id === 'M10086'
  const actions = {
    login: ['先登录会员', '进入模拟账号，查看余额、卡券和订单。'],
    profile: [p.name, '会员编号 ' + p.id + '\n' + p.level + ' · 演示资料'],
    upgrade: ['会员权益', p.benefit || '当前为普通会员。示例只展示入口，不办理升级。'],
    coupons: ['我的卡券', p.coupons ? tickets : '还没有优惠券'],
    points: ['我的积分', '当前 ' + p.points + ' 积分' + (p.signed ? '\n今天签到 +5' : '')],
    hours: ['住宿时长', '剩余 ' + p.hours + ' 小时，兑换条件由门店设置。'],
    orders: ['全部订单', history ? '湖畔店 · 大床房 1 晚' + (features.shop ? '\n商城 · 早餐券 2 张' : '') : '暂无订单'],
    hotel: ['酒店订单', history ? '湖畔店 · 大床房 1 晚\n已完成入住' : '暂无酒店订单'],
    activity: ['活动门票', '暂无活动订单'],
    shop: ['商城订单', history ? '早餐券 2 张 · 待使用' : '暂无商城订单'],
    recharge: ['在线充值', '当前余额 ' + p.balance + ' 元。这里只预览入口，不会发生扣款。'],
    checkin: ['今天已签到', '当前有 ' + p.points + ' 积分，今天不会重复加分。'],
    mall: ['积分商城', '早餐券 · 500 积分可兑换\n现有 ' + p.points + ' 积分，示例不扣积分。'],
    claim: ['领优惠券', '湖畔店 · 连住两晚减 20 元，仅供演示。'],
    phone: ['电话客服', '接入时可在这里联系门店。演示不拨号。'],
    chat: ['在线客服', '演示不会建立真实客服会话。'],
    promote: ['推广中心', '查看推广记录 · 暂无记录'],
    join: ['商家入驻', '独立酒店可从这里申请加入平台。示例不收集商户资料。'],
    manage: ['管理门店', '湖畔店 · 今日待接单 2 笔\n此账号只展示湖畔店。'],
    platform: market ? ['平台管理', '湖畔店、中心店已入驻。另有 1 家酒店待审核。'] : ['总部管理', '自营门店 2 家\n湖畔店、中心店'],
    clean: ['保洁控制台', '湖畔店 · 302 待清扫']
  }
  const [title, message] = actions[key === 'balance' ? 'recharge' : key]
  return { title, message, login: key === 'login' }
}
