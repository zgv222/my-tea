<template>
  <view class="search-bar" :style="{ paddingTop: statusBar + 'px' }">
    <view class="search-inner" @click="onTap">
      <text class="search-icon">🔍</text>
      <text class="search-placeholder">{{ placeholder }}</text>
      <text class="search-go">搜索</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateTo } from '@/utils/navigate'

const props = withDefaults(
  defineProps<{ placeholder?: string }>(),
  { placeholder: '搜索茶品、茶文化、茶礼…' }
)

const statusBar = ref(0)
// #ifdef APP-PLUS || H5 || MP
statusBar.value = (uni.getSystemInfoSync() as any).statusBarHeight || 0
// #endif

const onTap = () => {
  navigateTo('/pages/search/search')
}
</script>

<style lang="scss" scoped>
.search-bar {
  background: linear-gradient(135deg, #43cea2, #185a9d);
  padding: 12rpx 24rpx 24rpx;
}

.search-inner {
  display: flex;
  align-items: center;
  height: 72rpx;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 36rpx;
  padding: 0 20rpx;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.12);
}

.search-icon {
  font-size: 30rpx;
  margin-right: 12rpx;
}

.search-placeholder {
  flex: 1;
  color: #9aa0a6;
  font-size: 26rpx;
}

.search-go {
  font-size: 24rpx;
  color: #fff;
  background: #1a9d6b;
  padding: 8rpx 22rpx;
  border-radius: 28rpx;
}
</style>
