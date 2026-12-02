<template>
  <view class="tea-card" @click="onTap">
    <!-- 封面区域 -->
    <view class="cover-wrap" :style="{ background: tea.color }">
      <text class="cover-emoji">{{ tea.cover }}</text>
      <view v-if="tea.season" class="season-badge">宜{{ tea.season }}</view>
    </view>

    <!-- 信息区 -->
    <view class="info">
      <view class="name-row">
        <text class="name">{{ tea.name }}</text>
        <text class="cat-tag">{{ tea.category }}</text>
      </view>
      <text class="origin">{{ tea.origin }}</text>
      <text class="summary">{{ tea.summary }}</text>

      <!-- 风味标签 -->
      <view class="flavors">
        <text v-for="f in tea.flavors" :key="f" class="flavor">{{ f }}</text>
      </view>

      <!-- 底部价格 / 温度提示 -->
      <view class="foot" v-if="tea.brewTemp || tea.price">
        <text class="brew-hint" v-if="tea.brewTemp">🌡 {{ tea.brewTemp }}</text>
        <text class="price" v-if="tea.price">¥{{ tea.price }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Tea } from '@/types'
import { navigateTo } from '@/utils/navigate'

const props = defineProps<{ tea: Tea }>()

const onTap = () => {
  navigateTo(`/pages/tea-detail/tea-detail?id=${props.tea.id}`)
}
</script>

<style lang="scss" scoped>
.tea-card {
  background: #fff;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.06);
  /* 宽度由父级 grid 控制，自身不写死 */
}

/* ── 封面 ── */
.cover-wrap {
  position: relative;
  height: 220rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-emoji {
  font-size: 100rpx;
  filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.12));
}

.season-badge {
  position: absolute;
  left: 16rpx;
  top: 16rpx;
  font-size: 20rpx;
  color: #fff;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(8rpx);
  padding: 4rpx 14rpx;
  border-radius: 18rpx;
}

/* ── 信息 ── */
.info {
  padding: 22rpx 20rpx 24rpx;
}

.name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8rpx;
}

.name {
  font-size: 30rpx;
  font-weight: 800;
  color: #1a1a1a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
}

.cat-tag {
  flex-shrink: 0;
  font-size: 20rpx;
  color: #1a9d6b;
  background: rgba(26, 157, 107, 0.1);
  padding: 4rpx 14rpx;
  border-radius: 14rpx;
  font-weight: 600;
}

.origin {
  display: block;
  margin-top: 6rpx;
  font-size: 22rpx;
  color: #aaa;
}

.summary {
  display: block;
  margin-top: 10rpx;
  font-size: 23rpx;
  color: #777;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* ── 风味标签 ── */
.flavors {
  margin-top: 16rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}

.flavor {
  font-size: 21rpx;
  color: #c9852f;
  background: linear-gradient(135deg, rgba(201, 133, 47, 0.12), rgba(201, 133, 47, 0.06));
  padding: 5rpx 16rpx;
  border-radius: 14rpx;
  border: 1rpx solid rgba(201, 133, 47, 0.15);
}

/* ── 底部 ── */
.foot {
  margin-top: 16rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16rpx;
  border-top: 1rpx solid #f2efe6;
}

.brew-hint {
  font-size: 21rpx;
  color: #999;
}

.price {
  font-size: 30rpx;
  font-weight: 800;
  color: #c31432;
}
</style>
