<template>
  <view class="tab-bar">
    <view
      v-for="item in list"
      :key="item.pagePath"
      class="tab-item"
      :class="{ active: item.pagePath === active }"
      @click="switchTab(item)"
    >
      <text class="tab-icon">{{ item.icon }}</text>
      <text class="tab-text">{{ item.text }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const list = [
  { pagePath: 'pages/index/index', text: '首页', icon: '🏠' },
  { pagePath: 'pages/identify/identify', text: '识茶', icon: '🍵' },
  { pagePath: 'pages/academy/academy', text: '学院', icon: '📚' },
  { pagePath: 'pages/mine/mine', text: '我的', icon: '👤' },
]

const active = ref('')

const syncActive = () => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1]
  active.value = (current as any)?.route || ''
}

const switchTab = (item: { pagePath: string }) => {
  if (item.pagePath === active.value) return
  uni.switchTab({ url: '/' + item.pagePath })
}

onShow(syncActive)
</script>

<style lang="scss" scoped>
.tab-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 110rpx;
  padding-bottom: env(safe-area-inset-bottom);
  background: #ffffff;
  display: flex;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.06);
  z-index: 999;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8a8a8a;
  transition: color 0.2s;
}

.tab-item.active {
  color: #1a9d6b;
}

.tab-icon {
  font-size: 44rpx;
  line-height: 1;
  margin-bottom: 6rpx;
  filter: grayscale(0.6);
}

.tab-item.active .tab-icon {
  filter: none;
  transform: translateY(-2rpx);
}

.tab-text {
  font-size: 22rpx;
}
</style>
