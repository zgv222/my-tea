<template>
  <view class="page">
    <view class="header">
      <view class="title">学院</view>
      <view class="subtitle">茶文化 · 茶艺 · 慢生活课堂</view>
    </view>

    <view class="section-title">
      <text class="title-text">茶文化精选</text>
    </view>
    <view class="culture-list">
      <view
        v-for="item in cultures"
        :key="item.id"
        class="culture-card"
        :style="{ background: item.color }"
        @click="open(item)"
      >
        <view class="culture-cover">
          <text class="culture-emoji">{{ item.cover }}</text>
        </view>
        <view class="culture-info">
          <view class="culture-tag">{{ item.tag }}</view>
          <view class="culture-title">{{ item.title }}</view>
          <view class="culture-summary">{{ item.summary }}</view>
        </view>
      </view>
    </view>

    <view class="section-title">
      <text class="title-text">茶艺课程</text>
    </view>
    <view class="course-list">
      <view v-for="c in courses" :key="c.title" class="course-card">
        <view class="course-icon">{{ c.icon }}</view>
        <view class="course-body">
          <view class="course-title">{{ c.title }}</view>
          <view class="course-desc">{{ c.desc }}</view>
        </view>
        <text class="course-go">›</text>
      </view>
    </view>
    <view class="bottom-pad" />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCultures, getCourses } from '@/api'
import { teaCultures as mockCultures } from '@/data/teas'
import { navigateTo } from '@/utils/navigate'
import type { TeaCulture } from '@/types'
import type { Course } from '@/api'

const cultures = ref<TeaCulture[]>(mockCultures)
const courses = ref<Course[]>([])

onMounted(async () => {
  const [cList, courseList] = await Promise.all([getCultures(), getCourses()])
  cultures.value = cList
  courses.value = courseList
})

const open = (item: TeaCulture) => {
  navigateTo(`/pages/culture/culture?id=${item.id}`)
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f7f4ec;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #1a9d6b, #137a52);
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

.culture-list {
  padding: 0 24rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.culture-card {
  border-radius: 24rpx;
  padding: 28rpx;
  display: flex;
  align-items: center;
  color: #fff;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.culture-cover {
  width: 132rpx;
  height: 132rpx;
  border-radius: 20rpx;
  background: rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.culture-emoji {
  font-size: 72rpx;
}

.culture-info {
  flex: 1;
}

.culture-tag {
  font-size: 20rpx;
  padding: 2rpx 14rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.7);
  border-radius: 16rpx;
  margin-bottom: 10rpx;
}

.culture-title {
  font-size: 34rpx;
  font-weight: 700;
}

.culture-summary {
  margin-top: 8rpx;
  font-size: 24rpx;
  opacity: 0.9;
}

.course-list {
  padding: 0 24rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.course-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.course-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  background: rgba(26, 157, 107, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44rpx;
  margin-right: 20rpx;
}

.course-body {
  flex: 1;
}

.course-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #2b2b2b;
}

.course-desc {
  font-size: 24rpx;
  color: #8a8a8a;
  margin-top: 4rpx;
}

.course-go {
  font-size: 40rpx;
  color: #c9c9c9;
}

.bottom-pad {
  height: 140rpx;
}
</style>
