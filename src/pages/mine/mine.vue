<template>
  <view class="page">
    <view class="profile">
      <view class="avatar">🍵</view>
      <view class="user">
        <view class="nickname">茶友 · 清欢</view>
        <view class="uid">ID: tea_2026</view>
      </view>
    </view>

    <view class="stats">
      <view class="stat">
        <view class="stat-num">12</view>
        <view class="stat-label">品鉴</view>
      </view>
      <view class="stat">
        <view class="stat-num">8</view>
        <view class="stat-label">日记</view>
      </view>
      <view class="stat">
        <view class="stat-num">3</view>
        <view class="stat-label">收藏</view>
      </view>
    </view>

    <view class="section-title">
      <text class="title-text">我的口味画像</text>
    </view>
    <view class="profile-flavors">
      <text v-for="f in profile" :key="f" class="pf-tag">{{ f }}</text>
    </view>

    <view class="menu">
      <view class="menu-item" @click="go('/pages/quick/diary')">
        <text class="menu-icon">📔</text>
        <text class="menu-label">我的茶日记</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="go('/pages/quick/gift')">
        <text class="menu-icon">🎁</text>
        <text class="menu-label">茶礼订单</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="go('/pages/identify/identify')">
        <text class="menu-icon">🍃</text>
        <text class="menu-label">识茶图鉴</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="go('/pages/academy/academy')">
        <text class="menu-icon">📚</text>
        <text class="menu-label">茶艺学院</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
import { userFlavorProfile } from '@/data/teas'
import { navigateTo } from '@/utils/navigate'

const profile = userFlavorProfile

const go = (path: string) => {
  navigateTo(path)
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.profile {
  background: linear-gradient(135deg, #1a9d6b, #137a52);
  padding: 60rpx 40rpx 48rpx;
  display: flex;
  align-items: center;
  color: #fff;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64rpx;
  margin-right: 28rpx;
}

.nickname {
  font-size: 38rpx;
  font-weight: 700;
}

.uid {
  font-size: 24rpx;
  opacity: 0.85;
  margin-top: 6rpx;
}

.stats {
  display: flex;
  margin: -28rpx 24rpx 0;
  background: #fff;
  border-radius: 20rpx;
  padding: 28rpx 0;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.06);
}

.stat {
  flex: 1;
  text-align: center;
  position: relative;
}

.stat::after {
  content: '';
  position: absolute;
  right: 0;
  top: 12rpx;
  bottom: 12rpx;
  width: 1rpx;
  background: #eee;
}

.stat:last-child::after {
  display: none;
}

.stat-num {
  font-size: 40rpx;
  font-weight: 700;
  color: #1a9d6b;
}

.stat-label {
  font-size: 24rpx;
  color: #8a8a8a;
  margin-top: 4rpx;
}

.profile-flavors {
  padding: 0 24rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.pf-tag {
  font-size: 26rpx;
  color: #c9852f;
  background: rgba(201, 133, 47, 0.12);
  padding: 10rpx 28rpx;
  border-radius: 28rpx;
}

.menu {
  margin: 32rpx 24rpx 0;
  background: #fff;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.05);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx 28rpx;
  border-bottom: 1rpx solid #f2efe6;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.menu-label {
  flex: 1;
  font-size: 30rpx;
  color: #2b2b2b;
}

.menu-arrow {
  font-size: 36rpx;
  color: #c9c9c9;
}

.bottom-pad {
  height: 140rpx;
}
</style>
