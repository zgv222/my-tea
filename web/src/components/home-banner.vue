<template>
  <view class="banner-wrap">
    <swiper
      class="banner-swiper"
      :indicator-dots="true"
      indicator-color="rgba(255,255,255,0.5)"
      indicator-active-color="#ffffff"
      :autoplay="true"
      :interval="4000"
      :duration="500"
      :circular="true"
    >
      <swiper-item v-for="item in banners" :key="item.id">
        <view
          class="banner-card"
          :style="{ background: item.color }"
          @click="onTap(item)"
        >
          <view class="banner-tag">{{ item.type }}</view>
          <view class="banner-title">{{ item.title }}</view>
          <view class="banner-sub">{{ item.subtitle }}</view>
          <view class="banner-badge">{{ item.tag }}</view>
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHomeSummary } from '@/api'
import { banners as mockBanners } from '@/data/teas'
import { navigateTo } from '@/utils/navigate'
import type { BannerItem } from '@/types'

const banners = ref<BannerItem[]>(mockBanners)

onMounted(async () => {
  const data = await getHomeSummary()
  banners.value = data.banners
})

const onTap = (item: BannerItem) => {
  navigateTo(item.path)
}
</script>

<style lang="scss" scoped>
.banner-wrap {
  padding: 16rpx 24rpx 0;
}

.banner-swiper {
  height: 280rpx;
  border-radius: 24rpx;
  overflow: hidden;
}

.banner-card {
  position: relative;
  height: 280rpx;
  padding: 40rpx;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.banner-tag {
  align-self: flex-start;
  font-size: 22rpx;
  padding: 4rpx 16rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.7);
  border-radius: 20rpx;
  margin-bottom: 16rpx;
}

.banner-title {
  font-size: 44rpx;
  font-weight: 700;
  letter-spacing: 2rpx;
}

.banner-sub {
  margin-top: 12rpx;
  font-size: 26rpx;
  opacity: 0.92;
}

.banner-badge {
  position: absolute;
  right: 36rpx;
  top: 36rpx;
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  border: 2rpx solid rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30rpx;
  font-weight: 700;
}
</style>
