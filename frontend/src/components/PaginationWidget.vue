<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';

const coreStore = useCoreStore()
const { currentPage: page } = storeToRefs(coreStore)
</script>

<template>
  <div class="join mx-auto mt-2">
    <button class="join-item btn" @click="page--">«</button>
    <button v-for="(n, i) in 4" :key="i" class="join-item btn" :class="page + 1 === n ? 'btn-active' : ''"
      @click="page = n - 1">{{ n
      }}</button>
    <button class="join-item btn" @click="page++">»</button>
  </div>
</template>
