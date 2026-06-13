import { reactive, computed } from 'vue'
import { userStore } from './user.js'

const FOOTPRINT_KEY_PREFIX = 'blind_box_footprint_'

function getStorageKey() {
  return FOOTPRINT_KEY_PREFIX + userStore.user.id
}

function loadFootprints() {
  try {
    const stored = localStorage.getItem(getStorageKey())
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (e) {
    console.error('读取足迹失败', e)
  }
  return []
}

function saveFootprints(list) {
  try {
    localStorage.setItem(getStorageKey(), JSON.stringify(list))
  } catch (e) {
    console.error('保存足迹失败', e)
  }
}

export const footprintStore = reactive({
  list: loadFootprints(),

  addFootprint(item) {
    const existIndex = this.list.findIndex(function(f) { return f.id === item.id })
    if (existIndex !== -1) {
      this.list.splice(existIndex, 1)
    }
    this.list.unshift({
      id: item.id,
      category: item.category,
      mysteryTags: item.tags || item.mysteryTags || [],
      image: item.image || '',
      viewedAt: Date.now()
    })
    if (this.list.length > 100) {
      this.list = this.list.slice(0, 100)
    }
    saveFootprints(this.list)
  },

  removeFootprint(id) {
    const idx = this.list.findIndex(function(f) { return f.id === id })
    if (idx !== -1) {
      this.list.splice(idx, 1)
      saveFootprints(this.list)
    }
  },

  clearAll() {
    this.list = []
    saveFootprints(this.list)
  },

  grouped: computed(function() {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    const yesterday = today - 86400000

    const groups = {
      today: [],
      yesterday: [],
      earlier: []
    }

    for (var i = 0; i < footprintStore.list.length; i++) {
      var f = footprintStore.list[i]
      if (f.viewedAt >= today) {
        groups.today.push(f)
      } else if (f.viewedAt >= yesterday) {
        groups.yesterday.push(f)
      } else {
        groups.earlier.push(f)
      }
    }

    return groups
  })
})
