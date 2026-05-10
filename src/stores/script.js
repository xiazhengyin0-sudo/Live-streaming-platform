import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { dbGetAll, dbPut, dbDelete } from '../utils/db'
import { generateScript } from '../utils/ai'
import { genId } from '../utils/speech'

export const useScriptStore = defineStore('script', () => {
  const scripts = ref([])
  const loading = ref(false)
  const currentScript = ref(null)

  const savedScripts = computed(() => scripts.value.sort((a, b) => b.createdAt - a.createdAt))

  async function loadScripts() {
    try {
      scripts.value = await dbGetAll('scripts')
    } catch {
      scripts.value = []
    }
  }

  async function createScript(liveType, description, duration) {
    loading.value = true
    try {
      const result = await generateScript(liveType, description, duration)
      const script = {
        id: genId(),
        liveType,
        description,
        duration,
        title: result?.title || `${liveType}直播脚本`,
        summary: result?.summary || '',
        phases: result?.phases || [],
        coldRescue: result?.coldRescue || [],
        transitions: result?.transitions || [],
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      await dbPut('scripts', script)
      scripts.value.push(script)
      currentScript.value = script
      return script
    } finally {
      loading.value = false
    }
  }

  async function deleteScript(id) {
    await dbDelete('scripts', id)
    scripts.value = scripts.value.filter(s => s.id !== id)
    if (currentScript.value?.id === id) {
      currentScript.value = null
    }
  }

  async function getScript(id) {
    const found = scripts.value.find(s => s.id === id)
    if (found) {
      currentScript.value = found
      return found
    }
    return null
  }

  return { scripts, loading, currentScript, savedScripts, loadScripts, createScript, deleteScript, getScript }
})
