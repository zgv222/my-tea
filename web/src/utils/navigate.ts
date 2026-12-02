// 统一的页面跳转：自动区分 tabBar 页面与普通页面
const TAB_PAGES = [
  'pages/index/index',
  'pages/identify/identify',
  'pages/academy/academy',
  'pages/mine/mine',
]

export function navigateTo(path: string) {
  const clean = path.replace(/^\/+/, '')
  if (TAB_PAGES.some((p) => clean.startsWith(p))) {
    uni.switchTab({ url: '/' + clean })
  } else {
    uni.navigateTo({ url: '/' + clean })
  }
}
