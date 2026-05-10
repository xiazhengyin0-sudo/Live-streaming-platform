import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLiveStore = defineStore('live', () => {
  const isLive = ref(false)
  const startTime = ref(null)
  const currentPhaseIndex = ref(0)
  const script = ref(null)
  const elapsedSeconds = ref(0)
  const coldAlertTriggered = ref(false)
  const lastInteractionTime = ref(null)
  const coldThreshold = ref(30) // 30秒无互动触发冷场预警
  const timer = ref(null)
  const phaseHistory = ref([])

  const elapsedMinutes = computed(() => Math.floor(elapsedSeconds.value / 60))
  const currentPhase = computed(() => {
    if (!script.value?.phases?.length) return null
    return script.value.phases[currentPhaseIndex.value] || script.value.phases[0]
  })
  const totalDuration = computed(() => script.value?.duration || 60)
  const progress = computed(() => Math.min(elapsedMinutes.value / totalDuration.value, 1))
  const isColdAlert = computed(() => {
    if (!lastInteractionTime.value) return false
    return (Date.now() - lastInteractionTime.value) / 1000 > coldThreshold.value
  })

  function startLive(scriptData) {
    script.value = scriptData
    isLive.value = true
    startTime.value = Date.now()
    currentPhaseIndex.value = 0
    elapsedSeconds.value = 0
    coldAlertTriggered.value = false
    lastInteractionTime.value = Date.now()
    phaseHistory.value = []

    timer.value = setInterval(() => {
      elapsedSeconds.value = Math.floor((Date.now() - startTime.value) / 1000)
      checkPhase()
      checkColdAlert()
    }, 1000)
  }

  function stopLive() {
    isLive.value = false
    if (timer.value) {
      clearInterval(timer.value)
      timer.value = null
    }
  }

  function checkPhase() {
    if (!script.value?.phases?.length) return
    const phases = script.value.phases
    const minutes = elapsedMinutes.value
    
    for (let i = 0; i < phases.length; i++) {
      if (minutes >= phases[i].startTime && minutes < phases[i].endTime) {
        if (i !== currentPhaseIndex.value) {
          phaseHistory.value.push({
            phase: currentPhase.value,
            endTime: Date.now()
          })
          currentPhaseIndex.value = i
        }
        break
      }
    }
  }

  function checkColdAlert() {
    if (isColdAlert.value && !coldAlertTriggered.value) {
      coldAlertTriggered.value = true
    }
    if (!isColdAlert.value) {
      coldAlertTriggered.value = false
    }
  }

  function recordInteraction() {
    lastInteractionTime.value = Date.now()
    coldAlertTriggered.value = false
  }

  function nextPhase() {
    if (!script.value?.phases?.length) return
    if (currentPhaseIndex.value < script.value.phases.length - 1) {
      phaseHistory.value.push({
        phase: currentPhase.value,
        endTime: Date.now()
      })
      currentPhaseIndex.value++
    }
  }

  function prevPhase() {
    if (currentPhaseIndex.value > 0) {
      currentPhaseIndex.value--
    }
  }

  return {
    isLive, startTime, currentPhaseIndex, script, elapsedSeconds, elapsedMinutes,
    coldAlertTriggered, lastInteractionTime, coldThreshold, currentPhase,
    totalDuration, progress, isColdAlert, phaseHistory,
    startLive, stopLive, recordInteraction, nextPhase, prevPhase
  }
})
