<script setup>
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';

const coreStore = useCoreStore()
const { selectedMedia: media } = storeToRefs(coreStore)
</script>

<template>
  <div>
    <dialog id="my_modal_2" class="modal modal-open">
      <div class="modal-box rounded-3xl">
        <div v-if="media !== undefined" class="flex flex-col space-y-2">
          <img :src="media.image" :alt="media.title">
          <h3 class="text-3xl font-bold text-primary">{{ media.title }}</h3>
          <p class="text-secondary">{{ media.genres }}</p>
          <p class="text-3xl">{{ media.year || media.firstAir }} | {{ media.rating }}</p>
          <div class="divider"></div>
          <p class="py-4">{{ media.description || "Sin descripción" }}</p>
        </div>
        <div v-else>
          <h3 class="text-3xl text-error font-bold">Algo fué mal</h3>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop" @click="$emit('close-modal', false)">
        <button>x</button>
      </form>
    </dialog>
  </div>
</template>
