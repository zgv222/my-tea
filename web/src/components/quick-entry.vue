<template>
  <view class="quick-grid">
    <view
      v-for="item in entries"
      :key="item.id"
      class="quick-item"
      @click="onTap(item)"
    >
      <view class="quick-icon" :style="{ background: item.color }">
        <text class="quick-emoji">{{ item.icon }}</text>
      </view>
      <text class="quick-name">{{ item.name }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHomeSummary } from '@/api'
import { quickEntries as mockEntries } from '@/data/teas'
import { navigateTo } from '@/utils/navigate'
import type { QuickEntry } from '@/types'

const entries = ref<QuickEntry[]>(mockEntries)

onMounted(async () => {
  const data = await getHomeSummary()
  entries.value = data.quickEntries
})

const onTap = (item: QuickEntry) => {
  navigateTo(item.path)
}
</script>

<style lang="scss" scoped>
.quick-grid {
  display: flex;
  justify-content: space-between;
  padding: 24rpx;
  background: #fff;
  margin: 24rpx;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.05);
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.quick-icon {
  width: 104rpx;
  height: 104rpx;
  border-radius: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 16rpx rgba(0, 0, 0, 0.12);
  margin-bottom: 14rpx;
}

.quick-emoji {
  font-size: 52rpx;
}

.quick-name {
  font-size: 26rpx;
  color: #2b2b2b;
  font-weight: 600;
}
</style>
