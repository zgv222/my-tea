<template>
  <view class="guess">
    <view class="section-title">
      <text class="title-text">猜你喜欢</text>
      <text class="title-more">口味：清甜·鲜爽·淡雅 ›</text>
    </view>
    <scroll-view class="guess-scroll" scroll-x :show-scrollbar="false">
      <view class="guess-list">
        <tea-card v-for="tea in list" :key="tea.id" :tea="tea" />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getRecommend } from '@/api'
import { guessLike as mockList } from '@/data/teas'
import TeaCard from './tea-card.vue'
import type { Tea } from '@/types'

const list = ref<Tea[]>(mockList)

onMounted(async () => {
  list.value = await getRecommend()
})
</script>

<style lang="scss" scoped>
.guess {
  margin-top: 8rpx;
}

.guess-scroll {
  white-space: nowrap;
  width: 100%;
}

.guess-list {
  display: inline-flex;
  gap: 20rpx;
  padding: 0 24rpx 8rpx;
}
</style>
