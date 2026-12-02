<template>
  <view class="page" v-if="tea">
    <view class="hero" :style="{ background: tea.color }">
      <view class="hero-emoji">{{ tea.cover }}</view>
      <view class="hero-name">{{ tea.name }}</view>
      <view class="hero-meta">
        <text class="meta-chip">{{ tea.category }}</text>
        <text class="meta-chip">{{ tea.origin }}</text>
        <text v-if="tea.season" class="meta-chip">宜{{ tea.season }}</text>
      </view>
    </view>

    <view class="body">
      <view class="card">
        <view class="card-title">茶品简介</view>
        <view class="card-text">{{ tea.description }}</view>
      </view>

      <view class="card" v-if="tea.flavors.length">
        <view class="card-title">风味标签</view>
        <view class="flavors">
          <text v-for="f in tea.flavors" :key="f" class="flavor-tag">{{ f }}</text>
        </view>
      </view>

      <view class="card brew" v-if="tea.brewTemp || tea.brewTime">
        <view class="card-title">冲泡建议</view>
        <view class="brew-row" v-if="tea.brewTemp">
          <text class="brew-label">水温</text>
          <text class="brew-value">{{ tea.brewTemp }}</text>
        </view>
        <view class="brew-row" v-if="tea.brewTime">
          <text class="brew-label">时长</text>
          <text class="brew-value">{{ tea.brewTime }}</text>
        </view>
      </view>
    </view>

    <view class="footer">
      <view class="price" v-if="tea.price">
        <text class="price-unit">¥</text>{{ tea.price }}
        <text class="price-tip">/ 50g</text>
      </view>
      <view class="buy-btn" @click="onBuy">放入茶篮</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getTeaDetail } from '@/api'
import { getTeaById } from '@/data/teas'
import type { Tea } from '@/types'

const tea = ref<Tea>()

onLoad(async (options: any) => {
  const id = options?.id
  if (!id) return
  try {
    tea.value = await getTeaDetail(id)
  } catch {
    tea.value = getTeaById(id)
  }
  if (!tea.value) {
    uni.showToast({ title: '未找到该茶品', icon: 'none' })
  }
})

const onBuy = () => {
  uni.showToast({ title: '已加入茶篮 🍵', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 160rpx;
}

.hero {
  padding: 60rpx 40rpx;
  color: #fff;
  text-align: center;
}

.hero-emoji {
  font-size: 160rpx;
}

.hero-name {
  font-size: 48rpx;
  font-weight: 700;
  margin-top: 12rpx;
}

.hero-meta {
  margin-top: 20rpx;
  display: flex;
  justify-content: center;
  gap: 16rpx;
}

.meta-chip {
  font-size: 22rpx;
  padding: 6rpx 20rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.7);
  border-radius: 20rpx;
}

.body {
  padding: 24rpx;
}

.card {
  background: #fff;
  border-radius: 20rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #2b2b2b;
  margin-bottom: 16rpx;
  padding-left: 18rpx;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6rpx;
    bottom: 6rpx;
    width: 8rpx;
    border-radius: 4rpx;
    background: #1a9d6b;
  }
}

.card-text {
  font-size: 28rpx;
  color: #555;
  line-height: 1.7;
}

.flavors {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.flavor-tag {
  font-size: 24rpx;
  color: #c9852f;
  background: rgba(201, 133, 47, 0.12);
  padding: 8rpx 24rpx;
  border-radius: 20rpx;
}

.brew-row {
  display: flex;
  align-items: center;
  padding: 12rpx 0;
}

.brew-label {
  width: 120rpx;
  font-size: 26rpx;
  color: #8a8a8a;
}

.brew-value {
  font-size: 28rpx;
  color: #2b2b2b;
  font-weight: 600;
}

.footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 20rpx 32rpx calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.06);
}

.price {
  flex: 1;
  font-size: 44rpx;
  font-weight: 700;
  color: #c31432;
}

.price-unit {
  font-size: 28rpx;
}

.price-tip {
  font-size: 22rpx;
  color: #8a8a8a;
  font-weight: 400;
  margin-left: 6rpx;
}

.buy-btn {
  background: linear-gradient(135deg, #1a9d6b, #137a52);
  color: #fff;
  font-size: 30rpx;
  font-weight: 600;
  padding: 22rpx 56rpx;
  border-radius: 40rpx;
}
</style>
