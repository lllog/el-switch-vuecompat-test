<script setup lang="ts"></script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <el-switch v-model="value1" />{{ value1 }}
</template>
<script setup lang="ts">
import { ref } from 'vue'
const value1 = ref(false)
</script>
<style scoped></style>
