<template>
  <view class="page">
    <!-- 顶部渐变头 -->
    <view class="header">
      <view class="header-inner">
        <view class="title">识茶</view>
        <view class="subtitle">六大茶类 · 一图读懂中国茶</view>
      </view>
      <view class="header-wave" />
    </view>

    <!-- 分类标签（横向滚动，不截断） -->
    <scroll-view class="cats-wrap" scroll-x :show-scrollbar="false" enhanced :bounces="false">
      <view class="cat-list">
        <view
          v-for="c in categories"
          :key="c"
          class="cat-chip"
          :class="{ active: activeCat === c }"
          @click="activeCat = c"
        >
          {{ c }}
        </view>
      </view>
    </scroll-view>

    <!-- 茶品列表（双列瀑布） -->
    <view class="grid">
      <view v-for="tea in filtered" :key="tea.id" class="card-wrap">
        <tea-card :tea="tea" />
      </view>
    </view>

    <!-- 空状态 -->
    <view v-if="filtered.length === 0" class="empty">
      <text class="empty-emoji">🍵</text>
      <text class="empty-text">暂无此类茶品</text>
    </view>

    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getTeas } from '@/api'
import { teas as mockTeas } from '@/data/teas'
import TeaCard from '@/components/tea-card.vue'
import type { Tea } from '@/types'

const categories = ['全部', '绿茶', '白茶', '黄茶', '青茶', '红茶', '黑茶']
const activeCat = ref('全部')
const teas = ref<Tea[]>(mockTeas)

const filtered = computed(() =>
  activeCat.value === '全部'
    ? teas.value
    : teas.value.filter((t) => t.category === activeCat.value),
)

watch(
  activeCat,
  async (cat) => {
    const data = await getTeas(cat)
    teas.value = data.items
  },
  { immediate: true },
)
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
}

/* ── 头部 ── */
.header {
  position: relative;
  background: linear-gradient(160deg, #1a9d6b 0%, #0f7a52 50%, #0a5c3d 100%);
  padding: 24rpx 32rpx 56rpx;
  color: #fff;
}

.header-inner {
  position: relative;
  z-index: 1;
}

.title {
  font-size: 48rpx;
  font-weight: 800;
  letter-spacing: 2rpx;
}

.subtitle {
  margin-top: 10rpx;
  font-size: 25rpx;
  opacity: 0.85;
}

.header-wave {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 48rpx;
  background: #f7f4ec;
  border-radius: 28rpx 28rpx 0 0;
}

/* ── 分类标签 ── */
.cats-wrap {
  margin: -20rpx 0 8rpx;
  padding: 0 12rpx;
  white-space: nowrap;
}

.cat-list {
  display: inline-flex;
  gap: 14rpx;
  padding: 16rpx 18rpx;
  background: #fff;
  border-radius: 28rpx;
  box-shadow: 0 6rpx 24rpx rgba(0, 0, 0, 0.06);
}

.cat-chip {
  flex-shrink: 0;
  font-size: 26rpx;
  color: #666;
  padding: 12rpx 30rpx;
  border-radius: 32rpx;
  background: #f5f2ea;
  transition: all 0.2s ease;
}

.cat-chip.active {
  color: #fff;
  background: linear-gradient(135deg, #1a9d6b, #137a52);
  font-weight: 700;
  box-shadow: 0 4rpx 14rpx rgba(26, 157, 107, 0.35);
}

/* ── 双列网格 ── */
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
  padding: 20rpx 24rpx;
}

.card-wrap {
  width: calc((100% - 20rpx) / 2);
  flex-shrink: 0;
}

/* ── 空状态 ── */
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0;
}

.empty-emoji {
  font-size: 96rpx;
}

.empty-text {
  margin-top: 20rpx;
  font-size: 28rpx;
  color: #aaa;
}

.bottom-pad {
  height: 140rpx;
}
</style>
