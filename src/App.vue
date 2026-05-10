<template>
  <router-view />
  <van-tabbar v-model="active" route v-if="showTabbar">
    <van-tabbar-item to="/" icon="home-o">首页</van-tabbar-item>
    <van-tabbar-item to="/script/create" icon="notes-o">脚本</van-tabbar-item>
    <van-tabbar-item to="/live" icon="play-circle-o">直播</van-tabbar-item>
    <van-tabbar-item to="/phrases" icon="chat-o">话术</van-tabbar-item>
    <van-tabbar-item to="/toolbox" icon="apps-o">工具</van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const active = ref(0)
const route = useRoute()

const showTabbar = computed(() => {
  const hidden = ['/live/assist']
  return !hidden.includes(route.path)
})
</script>

<style>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  padding-bottom: 50px;
}
</style>
