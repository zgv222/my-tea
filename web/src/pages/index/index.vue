<template>
  <view class="home">
    <search-bar />
    <home-banner />
    <quick-entry />
    <today-recommend />
    <guess-like />
    <culture-select />
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
import SearchBar from '@/components/search-bar.vue'
import HomeBanner from '@/components/home-banner.vue'
import QuickEntry from '@/components/quick-entry.vue'
import TodayRecommend from '@/components/today-recommend.vue'
import GuessLike from '@/components/guess-like.vue'
import CultureSelect from '@/components/culture-select.vue'
</script>

<style lang="scss" scoped>
.home {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.bottom-pad {
  height: 140rpx;
}
</style>
