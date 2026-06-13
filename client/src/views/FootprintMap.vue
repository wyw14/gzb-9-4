<template>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
      <div>
        <h1 style="color:white;margin-bottom:8px;">🗺️ 足迹地图</h1>
        <p style="color:rgba(255,255,255,0.8);">你最近浏览过的盲盒都在这里</p>
      </div>
      <button
        v-if="footprintStore.list.length > 0"
        class="btn btn-danger"
        @click="handleClearAll"
      >
        一键清空
      </button>
    </div>

    <div v-if="footprintStore.list.length === 0" class="empty-state card">
      <h2>暂无浏览足迹</h2>
      <p>去首页逛逛，发现有趣的盲盒吧！</p>
      <router-link to="/" style="margin-top:16px;display:inline-block;">
        <button class="btn btn-primary">去首页看看</button>
      </router-link>
    </div>

    <div v-else>
      <div v-if="footprintStore.grouped.value.today.length > 0" class="footprint-group">
        <h3 class="footprint-group-title">今天</h3>
        <div class="footprint-list">
          <div
            v-for="f in footprintStore.grouped.value.today"
            :key="f.id"
            class="footprint-item card"
          >
            <router-link :to="'/item/' + f.id" class="footprint-item-link">
              <div class="footprint-item-img">
                <img :src="appendAuth(f.image)" alt="" />
              </div>
              <div class="footprint-item-info">
                <span class="footprint-category">{{ getCategoryName(f.category) }}</span>
                <div class="footprint-tags">
                  <span v-for="tag in f.mysteryTags" :key="tag" class="tag">{{ tag }}</span>
                </div>
                <span class="footprint-time">{{ formatTime(f.viewedAt) }}</span>
              </div>
            </router-link>
            <button class="footprint-remove" @click.prevent="handleRemove(f.id)" title="移除">✕</button>
          </div>
        </div>
      </div>

      <div v-if="footprintStore.grouped.value.yesterday.length > 0" class="footprint-group">
        <h3 class="footprint-group-title">昨天</h3>
        <div class="footprint-list">
          <div
            v-for="f in footprintStore.grouped.value.yesterday"
            :key="f.id"
            class="footprint-item card"
          >
            <router-link :to="'/item/' + f.id" class="footprint-item-link">
              <div class="footprint-item-img">
                <img :src="appendAuth(f.image)" alt="" />
              </div>
              <div class="footprint-item-info">
                <span class="footprint-category">{{ getCategoryName(f.category) }}</span>
                <div class="footprint-tags">
                  <span v-for="tag in f.mysteryTags" :key="tag" class="tag">{{ tag }}</span>
                </div>
                <span class="footprint-time">{{ formatTime(f.viewedAt) }}</span>
              </div>
            </router-link>
            <button class="footprint-remove" @click.prevent="handleRemove(f.id)" title="移除">✕</button>
          </div>
        </div>
      </div>

      <div v-if="footprintStore.grouped.value.earlier.length > 0" class="footprint-group">
        <h3 class="footprint-group-title">更早</h3>
        <div class="footprint-list">
          <div
            v-for="f in footprintStore.grouped.value.earlier"
            :key="f.id"
            class="footprint-item card"
          >
            <router-link :to="'/item/' + f.id" class="footprint-item-link">
              <div class="footprint-item-img">
                <img :src="appendAuth(f.image)" alt="" />
              </div>
              <div class="footprint-item-info">
                <span class="footprint-category">{{ getCategoryName(f.category) }}</span>
                <div class="footprint-tags">
                  <span v-for="tag in f.mysteryTags" :key="tag" class="tag">{{ tag }}</span>
                </div>
                <span class="footprint-time">{{ formatDate(f.viewedAt) }}</span>
              </div>
            </router-link>
            <button class="footprint-remove" @click.prevent="handleRemove(f.id)" title="移除">✕</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { footprintStore } from '../store/footprint.js'
import { appendAuth } from '../api/index.js'

const categories = {
  book: '书籍类',
  figure: '手办类',
  toy: '玩具类',
  game: '游戏类',
  digital: '数码类',
  other: '其他'
}

function getCategoryName(key) {
  return categories[key] || key
}

function formatTime(ts) {
  var d = new Date(ts)
  var h = String(d.getHours()).padStart(2, '0')
  var m = String(d.getMinutes()).padStart(2, '0')
  return h + ':' + m
}

function formatDate(ts) {
  var d = new Date(ts)
  var y = d.getFullYear()
  var mo = String(d.getMonth() + 1).padStart(2, '0')
  var da = String(d.getDate()).padStart(2, '0')
  var h = String(d.getHours()).padStart(2, '0')
  var m = String(d.getMinutes()).padStart(2, '0')
  return y + '-' + mo + '-' + da + ' ' + h + ':' + m
}

function handleRemove(id) {
  footprintStore.removeFootprint(id)
}

function handleClearAll() {
  if (confirm('确定要清空所有浏览足迹吗？此操作不可撤销。')) {
    footprintStore.clearAll()
  }
}
</script>
