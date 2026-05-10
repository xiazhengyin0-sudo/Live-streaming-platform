import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { DEFAULT_PHRASES, SCENE_CATEGORIES } from '../utils/speech'

export const usePhraseStore = defineStore('phrases', () => {
  const favorites = ref(JSON.parse(localStorage.getItem('phrase_favorites') || '[]'))
  const customs = ref(JSON.parse(localStorage.getItem('phrase_customs') || '[]'))
  const activeCategory = ref('all')

  const allPhrases = computed(() => {
    const result = {}
    for (const [key, list] of Object.entries(DEFAULT_PHRASES)) {
      result[key] = list.map(p => ({
        ...p,
        isFavorite: favorites.value.includes(p.id)
      }))
    }
    return result
  })

  const filteredPhrases = computed(() => {
    if (activeCategory.value === 'all') {
      return allPhrases.value
    }
    const key = activeCategory.value
    return { [key]: allPhrases.value[key] || [] }
  })

  const categories = computed(() => SCENE_CATEGORIES)

  function toggleFavorite(id) {
    const idx = favorites.value.indexOf(id)
    if (idx >= 0) {
      favorites.value.splice(idx, 1)
    } else {
      favorites.value.push(id)
    }
    localStorage.setItem('phrase_favorites', JSON.stringify(favorites.value))
  }

  function addCustom(categoryId, content, tags = []) {
    const item = {
      id: 'custom_' + Date.now(),
      content,
      tags,
      isCustom: true,
      isFavorite: false
    }
    customs.value.push({ ...item, categoryId })
    localStorage.setItem('phrase_customs', JSON.stringify(customs.value))
    return item
  }

  function removeCustom(id) {
    customs.value = customs.value.filter(c => c.id !== id)
    localStorage.setItem('phrase_customs', JSON.stringify(customs.value))
  }

  function setCategory(cat) {
    activeCategory.value = cat
  }

  return {
    favorites, customs, activeCategory,
    allPhrases, filteredPhrases, categories,
    toggleFavorite, addCustom, removeCustom, setCategory
  }
})
