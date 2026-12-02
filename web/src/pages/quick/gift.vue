<template>
  <view class="page">
    <view class="header">
      <view class="title">茶礼</view>
      <view class="subtitle">送对茶 · 更送心意</view>
    </view>

    <view class="list">
      <view v-for="g in gifts" :key="g.name" class="gift">
        <view class="gift-cover" :style="{ background: g.color }">
          <text class="gift-emoji">{{ g.emoji }}</text>
        </view>
        <view class="gift-info">
          <view class="gift-name">{{ g.name }}</view>
          <view class="gift-desc">{{ g.desc }}</view>
          <view class="gift-foot">
            <text class="gift-price">¥{{ g.price }}</text>
            <text class="gift-btn" @click="onBuy(g.name)">选礼</text>
          </view>
        </view>
      </view>
    </view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
const gifts = [
  {
    name: '春茶尝鲜礼盒',
    desc: '龙井 + 碧螺春 · 清新开场',
    emoji: '🌿',
    color: 'linear-gradient(135deg,#56ab2f,#a8e063)',
    price: 268,
  },
  {
    name: '岩韵工夫礼盒',
    desc: '大红袍 + 铁观音 · 浓情厚意',
    emoji: '⛰️',
    color: 'linear-gradient(135deg,#c31432,#240b36)',
    price: 398,
  },
  {
    name: '暖冬红茶礼盒',
    desc: '正山小种 + 滇红 · 温润相随',
    emoji: '🔥',
    color: 'linear-gradient(135deg,#f12711,#f5af19)',
    price: 228,
  },
]

const onBuy = (name: string) => {
  uni.showToast({ title: `已选择「${name}」`, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #c31432, #240b36);
  padding: 32rpx 32rpx 40rpx;
  color: #fff;
}

.title {
  font-size: 44rpx;
  font-weight: 700;
}

.subtitle {
  margin-top: 8rpx;
  font-size: 24rpx;
  opacity: 0.9;
}

.list {
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.gift {
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.gift-cover {
  width: 140rpx;
  height: 140rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.gift-emoji {
  font-size: 76rpx;
}

.gift-info {
  flex: 1;
}

.gift-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #2b2b2b;
}

.gift-desc {
  font-size: 24rpx;
  color: #8a8a8a;
  margin-top: 6rpx;
}

.gift-foot {
  margin-top: 16rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.gift-price {
  font-size: 36rpx;
  font-weight: 700;
  color: #c31432;
}

.gift-btn {
  font-size: 26rpx;
  color: #fff;
  background: linear-gradient(135deg, #c31432, #240b36);
  padding: 12rpx 36rpx;
  border-radius: 30rpx;
}

.bottom-pad {
  height: 140rpx;
}
</style>
