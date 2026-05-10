<template>
  <div class="page">
    <van-nav-bar title="话术库" />

    <!-- 分类标签 -->
    <div class="category-tabs">
      <div
        class="cat-tab"
        :class="{ active: activeCat === 'all' }"
        @click="activeCat = 'all'"
      >全部</div>
      <div
        v-for="cat in categories"
        :key="cat.id"
        class="cat-tab"
        :class="{ active: activeCat === cat.id }"
        @click="activeCat = cat.id"
      >
        {{ cat.icon }} {{ cat.name }}
      </div>
    </div>

    <!-- 搜索 -->
    <div class="search-area">
      <van-search v-model="keyword" placeholder="搜索话术..." shape="round" />
    </div>

    <!-- 话术列表 -->
    <div class="phrase-groups">
      <template v-for="(phrases, catId) in displayPhrases" :key="catId">
        <div class="group-title">
          {{ getCategoryInfo(catId)?.icon }} {{ getCategoryInfo(catId)?.name }}
        </div>
        <div class="phrase-list">
          <div
            v-for="p in filterByKeyword(phrases)"
            :key="p.id"
            class="phrase-item card"
          >
            <div class="phrase-content">{{ p.content }}</div>
            <div class="phrase-footer">
              <div class="phrase-tags">
                <van-tag v-for="tag in p.tags" :key="tag" plain size="medium" type="primary">{{ tag }}</van-tag>
              </div>
              <div class="phrase-actions">
                <van-icon
                  :name="p.isFavorite ? 'like' : 'like-o'"
                  :color="p.isFavorite ? '#ff6034' : '#999'"
                  size="20"
                  @click="toggleFav(p.id)"
                />
                <van-icon name="description" color="#999" size="18" @click="copyText(p.content)" />
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- 添加自定义话术 -->
    <van-floating-bubble icon="plus" @click="showAddPopup = true" />

    <van-popup v-model:show="showAddPopup" position="bottom" round :style="{ maxHeight: '60vh' }">
      <div class="add-popup">
        <h3>添加自定义话术</h3>
        <van-field v-model="newPhrase.content" type="textarea" rows="3" placeholder="输入话术内容..." />
        <van-field v-model="newPhrase.tagsInput" placeholder="标签，用逗号分隔" label="标签" />
        <van-field v-model="newPhrase.categoryId" is-link readonly label="分类" placeholder="选择分类"
          @click="showCatPicker = true" />
        <van-button type="primary" block round @click="addCustomPhrase" style="margin-top: 12px">添加</van-button>
      </div>
    </van-popup>

    <van-popup v-model:show="showCatPicker" position="bottom" round>
      <van-picker :columns="categoryPickerCols" @confirm="onCatPick" @cancel="showCatPicker = false" />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePhraseStore } from '../stores/phrases'
import { SCENE_CATEGORIES } from '../utils/speech'
import { showSuccessToast } from 'vant'

const phraseStore = usePhraseStore()
const categories = SCENE_CATEGORIES
const activeCat = ref('all')
const keyword = ref('')
const showAddPopup = ref(false)
const showCatPicker = ref(false)

const newPhrase = ref({
  content: '',
  tagsInput: '',
  categoryId: ''
})

const displayPhrases = computed(() => {
  if (activeCat.value === 'all') {
    return phraseStore.allPhrases
  }
  const key = activeCat.value
  return { [key]: phraseStore.allPhrases[key] || [] }
})

const categoryPickerCols = computed(() =>
  categories.map(c => ({ text: `${c.icon} ${c.name}`, value: c.id }))
)

function getCategoryInfo(catId) {
  return SCENE_CATEGORIES.find(c => c.id === catId)
}

function filterByKeyword(phrases) {
  if (!keyword.value.trim()) return phrases
  return phrases.filter(p => p.content.includes(keyword.value))
}

function toggleFav(id) {
  phraseStore.toggleFavorite(id)
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
    showSuccessToast('已复制')
  }
}

function onCatPick({ selectedValues }) {
  newPhrase.value.categoryId = selectedValues[0]
  showCatPicker.value = false
}

function addCustomPhrase() {
  if (!newPhrase.value.content.trim()) return
  const tags = newPhrase.value.tagsInput.split(',').map(t => t.trim()).filter(Boolean)
  phraseStore.addCustom(newPhrase.value.categoryId || 'opening', newPhrase.value.content, tags)
  newPhrase.value = { content: '', tagsInput: '', categoryId: '' }
  showAddPopup.value = false
  showSuccessToast('添加成功')
}
</script>

<style scoped>
.category-tabs {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  overflow-x: auto;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
}
.category-tabs::-webkit-scrollbar {
  display: none;
}
.cat-tab {
  flex-shrink: 0;
  padding: 6px 14px;
  border-radius: 16px;
  background: var(--card-bg);
  font-size: 12px;
  cursor: pointer;
  border: 1px solid var(--border);
  transition: all 0.2s;
}
.cat-tab.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.search-area {
  padding: 0 12px;
}

.phrase-groups {
  padding: 0 12px 80px;
}
.group-title {
  font-size: 15px;
  font-weight: 600;
  padding: 12px 4px 8px;
  color: var(--text);
}
.phrase-item {
  padding: 12px;
  margin-bottom: 8px;
}
.phrase-content {
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 8px;
}
.phrase-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.phrase-tags {
  display: flex;
  gap: 4px;
}
.phrase-actions {
  display: flex;
  gap: 12px;
}

.add-popup {
  padding: 20px;
}
.add-popup h3 {
  font-size: 16px;
  margin-bottom: 12px;
}
</style>
