<template>
  <view class="page">
    <view class="header">
      <view class="title">茶日记</view>
      <view class="subtitle">记录每日一盏清欢</view>
    </view>

    <view class="list">
      <view v-for="(d, i) in diaries" :key="i" class="diary">
        <view class="diary-date">
          <view class="date-day">{{ d.day }}</view>
          <view class="date-month">{{ d.month }}</view>
        </view>
        <view class="diary-body">
          <view class="diary-tea">{{ d.tea }}</view>
          <view class="diary-text">{{ d.text }}</view>
        </view>
      </view>
    </view>

    <view class="add-btn" @click="onAdd">＋ 写今日茶日记</view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
const diaries = [
  {
    day: '29',
    month: '7月',
    tea: '安吉白茶',
    text: '小暑第一天，泡了一杯安吉白茶，清鲜得像咬了一口青瓜，暑气全消。',
  },
  {
    day: '22',
    month: '7月',
    tea: '正山小种',
    text: '雨天适合喝红茶，松烟香配一本闲书，一下午都很安稳。',
  },
  {
    day: '15',
    month: '7月',
    tea: '铁观音',
    text: '用盖碗泡了七道，兰花香一层层展开，原来「观音韵」是这个意思。',
  },
]

const onAdd = () => {
  uni.showToast({ title: '打开日记编辑器 ✍️', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #43cea2, #185a9d);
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

.diary {
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.diary-date {
  width: 96rpx;
  text-align: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.date-day {
  font-size: 44rpx;
  font-weight: 700;
  color: #1a9d6b;
}

.date-month {
  font-size: 22rpx;
  color: #8a8a8a;
}

.diary-body {
  flex: 1;
}

.diary-tea {
  font-size: 30rpx;
  font-weight: 700;
  color: #2b2b2b;
}

.diary-text {
  font-size: 26rpx;
  color: #8a8a8a;
  margin-top: 6rpx;
  line-height: 1.6;
}

.add-btn {
  margin: 16rpx 24rpx 0;
  background: #1a9d6b;
  color: #fff;
  text-align: center;
  padding: 26rpx;
  border-radius: 20rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.bottom-pad {
  height: 140rpx;
}
</style>
