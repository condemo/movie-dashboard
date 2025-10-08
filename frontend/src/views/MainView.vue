<script setup lang="ts">
import NavMenu from '../components/NavMenu.vue';
import PaginationWidget from '../components/PaginationWidget.vue';
import MovieCard from '../components/MovieCard.vue';
import { useCoreStore } from '../stores/core';
import { storeToRefs } from 'pinia';

const coreStore = useCoreStore()
const { currentPage, mediaList } = storeToRefs(coreStore)

const updateData = async () => {
  coreStore.updateData()
  console.log(mediaList.value)
}

</script>

<template>
  <div>
    <NavMenu />
    <div class="flex flex-col mx-auto text-center h-screen p-3">
      <button class="btn btn-primary" @click="updateData()">TEST</button>
      <div class="flex flex-wrap justify-center scroll-smooth space-x-4 space-y-4">
        <div v-for="index in mediaList?.length" :key="index">
          <MovieCard />
        </div>
      </div>
      <div class="fixed bottom-4 w-screen">
        <PaginationWidget :page="currentPage" />
      </div>
    </div>
  </div>
</template>
