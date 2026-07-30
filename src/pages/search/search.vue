<template>
  <view class="page">
    <view class="search-head">
      <view class="input-wrap">
        <text class="input-icon">🔍</text>
        <input
          class="input"
          v-model="keyword"
          placeholder="搜索茶品 / 茶文化 / 茶礼"
          confirm-type="search"
          @confirm="doSearch"
        />
      </view>
      <text class="cancel" @click="doSearch">搜索</text>
    </view>

    <view class="hot" v-if="!keyword">
      <view class="hot-title">热门搜索</view>
      <view class="hot-list">
        <text
          v-for="h in hotWords"
          :key="h"
          class="hot-word"
          @click="keyword = h"
        >
          {{ h }}
        </text>
      </view>
    </view>

    <view class="result" v-else>
      <view class="result-count" v-if="results.length">
        找到 {{ results.length }} 个结果
      </view>
      <view class="result-count" v-else>没有找到「{{ keyword }}」相关结果</view>
      <view class="grid">
        <tea-card v-for="tea in results" :key="tea.id" :tea="tea" />
      </view>
    </view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { teas } from '@/data/teas'
import TeaCard from '@/components/tea-card.vue'

const keyword = ref('')
const hotWords = ['西湖龙井', '安吉白茶', '铁观音', '大红袍', '工夫茶', '白毫银针']

const results = computed(() => {
  const k = keyword.value.trim()
  if (!k) return []
  return teas.filter(
    (t) =>
      t.name.includes(k) ||
      t.category.includes(k) ||
      t.origin.includes(k) ||
      t.flavors.some((f) => f.includes(k))
  )
})

const doSearch = () => {
  uni.hideKeyboard()
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.search-head {
  display: flex;
  align-items: center;
  padding: 20rpx 24rpx;
  background: #fff;
}

.input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  background: #f2efe6;
  border-radius: 36rpx;
  padding: 0 24rpx;
  height: 72rpx;
}

.input-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.input {
  flex: 1;
  font-size: 28rpx;
}

.cancel {
  margin-left: 20rpx;
  font-size: 28rpx;
  color: #1a9d6b;
  font-weight: 600;
}

.hot {
  padding: 32rpx 24rpx;
}

.hot-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #2b2b2b;
  margin-bottom: 20rpx;
}

.hot-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.hot-word {
  font-size: 26rpx;
  color: #555;
  background: #fff;
  padding: 12rpx 28rpx;
  border-radius: 28rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.04);
}

.result {
  padding: 24rpx;
}

.result-count {
  font-size: 26rpx;
  color: #8a8a8a;
  margin-bottom: 16rpx;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.grid :deep(.tea-card) {
  width: calc((100% - 20rpx) / 2);
}

.bottom-pad {
  height: 40rpx;
}
</style>
