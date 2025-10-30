<script setup lang="ts">
import NavMenu from '../components/NavMenu.vue';
import PaginationWidget from '../components/PaginationWidget.vue';
import MovieCard from '../components/MovieCard.vue';
import MediaDetails from '../components/MediaDetails.vue';
import { useCoreStore } from '../stores/core';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const coreStore = useCoreStore()
const { mediaList, filter } = storeToRefs(coreStore)
const detailsModal = ref<boolean>(false)

const swapDetails = (mode: boolean) => {
  detailsModal.value = mode
}

</script>

<template>
  <div>
    <NavMenu />
    <div class="flex flex-col mx-auto text-center h-screen p-3">
      <div class="flex flex-wrap justify-center scroll-smooth space-x-4 space-y-4">
        <div v-for="(media, index) in mediaList" :key="index">
          <MovieCard :media="media" :i="index" @open-modal="swapDetails" />
        </div>
      </div>
      <div class="fixed bottom-4 w-screen">
        <PaginationWidget v-show="!filter.Fav && !filter.Viewed && !filter.Recomended" />
      </div>
      <MediaDetails v-if="detailsModal" @close-modal="swapDetails" />
    </div>
  </div>
</template>
