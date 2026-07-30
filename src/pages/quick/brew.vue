<template>
  <view class="page">
    <view class="header">
      <view class="title">泡茶</view>
      <view class="subtitle">盖碗冲泡 · 三步泡出好茶</view>
    </view>

    <view class="steps">
      <view v-for="(s, i) in steps" :key="i" class="step">
        <view class="step-no">{{ i + 1 }}</view>
        <view class="step-body">
          <view class="step-title">{{ s.title }}</view>
          <view class="step-desc">{{ s.desc }}</view>
        </view>
      </view>
    </view>

    <view class="tip">
      <text class="tip-icon">💡</text>
      <text class="tip-text">小贴士：绿茶水温 80–85℃，乌龙与红茶可用沸水，更能激发香气。</text>
    </view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
const steps = [
  { title: '温杯烫盏', desc: '以沸水浇淋盖碗与品杯，既洁具又聚香。' },
  { title: '投茶注水', desc: '茶水比约 1:50，沿杯壁缓注，避免冲散茶叶。' },
  { title: '出汤分茶', desc: '首泡润茶即倒，后续依茶类掌握时间，低斟匀汤。' },
]
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #f7971e, #ffd200);
  padding: 32rpx 32rpx 40rpx;
  color: #5a3b00;
}

.title {
  font-size: 44rpx;
  font-weight: 700;
}

.subtitle {
  margin-top: 8rpx;
  font-size: 24rpx;
  opacity: 0.85;
}

.steps {
  padding: 32rpx 24rpx 0;
}

.step {
  display: flex;
  align-items: flex-start;
  background: #fff;
  border-radius: 20rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.step-no {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #f7971e, #ffd200);
  color: #5a3b00;
  font-size: 30rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.step-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #2b2b2b;
}

.step-desc {
  font-size: 26rpx;
  color: #8a8a8a;
  margin-top: 8rpx;
  line-height: 1.6;
}

.tip {
  margin: 8rpx 24rpx;
  background: rgba(26, 157, 107, 0.1);
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  align-items: flex-start;
}

.tip-icon {
  font-size: 32rpx;
  margin-right: 12rpx;
}

.tip-text {
  flex: 1;
  font-size: 26rpx;
  color: #137a52;
  line-height: 1.6;
}

.bottom-pad {
  height: 140rpx;
}
</style>
