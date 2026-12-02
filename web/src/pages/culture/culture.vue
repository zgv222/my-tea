<template>
  <view class="page" v-if="culture">
    <view class="hero" :style="{ background: culture.color }">
      <view class="hero-emoji">{{ culture.cover }}</view>
      <view class="hero-title">{{ culture.title }}</view>
      <view class="hero-author" v-if="culture.author">
        文 / {{ culture.author }}
      </view>
    </view>

    <view class="body">
      <view class="tag">{{ culture.tag }}</view>
      <view class="summary">{{ culture.summary }}</view>
      <view class="content">
        <view v-for="(p, i) in culture.content" :key="i" class="para">
          {{ p }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getCultureDetail } from '@/api'
import { teaCultures } from '@/data/teas'
import type { TeaCulture } from '@/types'

const culture = ref<TeaCulture>()

onLoad(async (options: any) => {
  const id = options?.id
  if (!id) return
  try {
    culture.value = await getCultureDetail(id)
  } catch {
    culture.value = teaCultures.find((c) => c.id === id)
  }
  if (culture.value) {
    uni.setNavigationBarTitle({ title: culture.value.title })
  }
})
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
}

.hero {
  padding: 80rpx 40rpx 60rpx;
  color: #fff;
  text-align: center;
}

.hero-emoji {
  font-size: 140rpx;
}

.hero-title {
  font-size: 44rpx;
  font-weight: 700;
  margin-top: 16rpx;
}

.hero-author {
  font-size: 24rpx;
  opacity: 0.9;
  margin-top: 10rpx;
}

.body {
  margin: -28rpx 24rpx 40rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 36rpx 32rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.06);
}

.tag {
  display: inline-block;
  font-size: 22rpx;
  color: #1a9d6b;
  border: 1rpx solid #1a9d6b;
  border-radius: 18rpx;
  padding: 4rpx 18rpx;
}

.summary {
  font-size: 30rpx;
  font-weight: 600;
  color: #2b2b2b;
  margin: 20rpx 0 24rpx;
}

.content .para {
  font-size: 28rpx;
  color: #555;
  line-height: 1.9;
  margin-bottom: 20rpx;
  text-indent: 2em;
}
</style>
