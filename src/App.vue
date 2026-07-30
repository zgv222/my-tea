<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('茶语 App Launch')
})

onShow(() => {
  console.log('茶语 App Show')
})

onHide(() => {
  console.log('茶语 App Hide')
})
</script>

<style lang="scss">
/* 全局样式：茶语主题 —— 以「茶绿」为主色，宣纸暖白为底 */
page {
  --tea-primary: #1a9d6b;
  --tea-primary-dark: #137a52;
  --tea-accent: #c9852f;
  --tea-bg: #f7f4ec;
  --tea-card: #ffffff;
  --tea-text: #2b2b2b;
  --tea-text-weak: #8a8a8a;
  background-color: var(--tea-bg);
  color: var(--tea-text);
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue',
    Helvetica, sans-serif;
  font-size: 28rpx;
  line-height: 1.6;
}

view,
text,
button,
input,
image,
scroll-view {
  box-sizing: border-box;
}

.container {
  padding: 24rpx;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 32rpx 24rpx 16rpx;

  .title-text {
    font-size: 34rpx;
    font-weight: 700;
    color: var(--tea-text);
    position: relative;
    padding-left: 20rpx;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 8rpx;
      height: 30rpx;
      border-radius: 4rpx;
      background: var(--tea-primary);
    }
  }

  .title-more {
    font-size: 24rpx;
    color: var(--tea-text-weak);
  }
}
</style>
