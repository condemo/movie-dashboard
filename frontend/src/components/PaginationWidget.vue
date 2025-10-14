<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';

const coreStore = useCoreStore()
const { currentPage: page, totalPages } = storeToRefs(coreStore)
</script>

<template>
  <div class="join mx-auto mt-2">
    <button class="join-item btn" :class="page === 0 ? 'btn-disabled' : ''"
      @click="page > 0 ? page-- : page = page">«</button>
    <button v-show="page > 0" class="join-item btn" @click="page = 0">1</button>
    <button class="join-item btn btn-active">{{ page + 1 }}</button>
    <button class="join-item btn btn-disabled">...</button>
    <button class="join-item btn" @click="page = totalPages">{{ totalPages + 1 }}</button>
    <button class="join-item btn" @click="page === totalPages ? null : page++">»</button>
  </div>
</template>
