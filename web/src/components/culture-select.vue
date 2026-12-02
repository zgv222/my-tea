<template>
  <view class="culture">
    <view class="section-title">
      <text class="title-text">茶文化精选</text>
      <text class="title-more" @click="onMore">查看全部 ›</text>
    </view>
    <view class="culture-list">
      <view
        v-for="item in cultures"
        :key="item.id"
        class="culture-card"
        :style="{ background: item.color }"
        @click="onTap(item)"
      >
        <view class="culture-cover">
          <text class="culture-emoji">{{ item.cover }}</text>
        </view>
        <view class="culture-info">
          <view class="culture-tag">{{ item.tag }}</view>
          <view class="culture-title">{{ item.title }}</view>
          <view class="culture-summary">{{ item.summary }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHomeSummary } from '@/api'
import { teaCultures as mockCultures } from '@/data/teas'
import { navigateTo } from '@/utils/navigate'
import type { TeaCulture } from '@/types'

const cultures = ref<TeaCulture[]>(mockCultures)

onMounted(async () => {
  const data = await getHomeSummary()
  cultures.value = data.cultures
})

const onTap = (item: TeaCulture) => {
  navigateTo(`/pages/culture/culture?id=${item.id}`)
}

const onMore = () => {
  navigateTo('/pages/academy/academy')
}
</script>

<style lang="scss" scoped>
.culture {
  margin-top: 16rpx;
  padding-bottom: 40rpx;
}

.culture-list {
  padding: 0 24rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.culture-card {
  border-radius: 24rpx;
  padding: 28rpx;
  display: flex;
  align-items: center;
  color: #fff;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.culture-cover {
  width: 132rpx;
  height: 132rpx;
  border-radius: 20rpx;
  background: rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.culture-emoji {
  font-size: 72rpx;
}

.culture-info {
  flex: 1;
}

.culture-tag {
  align-self: flex-start;
  font-size: 20rpx;
  padding: 2rpx 14rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.7);
  border-radius: 16rpx;
  margin-bottom: 10rpx;
}

.culture-title {
  font-size: 34rpx;
  font-weight: 700;
}

.culture-summary {
  margin-top: 8rpx;
  font-size: 24rpx;
  opacity: 0.9;
  line-height: 1.4;
}
</style>
