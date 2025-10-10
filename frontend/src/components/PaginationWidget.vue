<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';

const coreStore = useCoreStore()
const { currentPage: page } = storeToRefs(coreStore)
</script>

<template>
  <div class="join mx-auto mt-2">
    <button class="join-item btn" :class="page === 0 ? 'btn-disabled' : ''"
      @click="page > 0 ? page-- : page = page">«</button>
    <button class="join-item btn">{{ page + 1 }}</button>
    <button class="join-item btn" @click="page++">»</button>
  </div>
</template>
