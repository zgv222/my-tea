<template>
  <view class="today" @click="onTap" v-if="recommend.tea">
    <view class="today-left">
      <view class="today-label">今日宜饮</view>
      <view class="today-term">「{{ recommend.solarTerm }}」</view>
      <view class="today-tea">{{ recommend.tea.name }}</view>
      <view class="today-slogan">{{ recommend.slogan }}</view>
    </view>
    <view class="today-right" :style="{ background: recommend.tea.color }">
      <text class="today-emoji">{{ recommend.tea.cover }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getToday } from '@/api'
import { todayRecommend as mockRecommend } from '@/data/teas'
import { getSolarTerm } from '@/utils/solarTerm'
import { navigateTo } from '@/utils/navigate'
import type { Tea } from '@/types'

interface TodayData {
  solarTerm: string
  slogan: string
  tea: Tea
}

const recommend = ref<TodayData>({
  solarTerm: getSolarTerm(),
  slogan: mockRecommend.slogan,
  tea: mockRecommend.tea,
})

onMounted(async () => {
  recommend.value = await getToday()
})

const onTap = () => {
  navigateTo(`/pages/tea-detail/tea-detail?id=${recommend.value.tea.id}`)
}
</script>

<style lang="scss" scoped>
.today {
  margin: 24rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

.today::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 10rpx;
  background: #1a9d6b;
}

.today-left {
  flex: 1;
  padding-left: 8rpx;
}

.today-label {
  display: inline-block;
  font-size: 22rpx;
  color: #1a9d6b;
  border: 1rpx solid #1a9d6b;
  border-radius: 18rpx;
  padding: 2rpx 14rpx;
  margin-bottom: 16rpx;
}

.today-term {
  font-size: 26rpx;
  color: #8a8a8a;
}

.today-tea {
  font-size: 44rpx;
  font-weight: 700;
  color: #2b2b2b;
  margin: 6rpx 0;
}

.today-slogan {
  font-size: 24rpx;
  color: #8a8a8a;
}

.today-right {
  width: 160rpx;
  height: 160rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 24rpx;
  flex-shrink: 0;
}

.today-emoji {
  font-size: 88rpx;
}
</style>
