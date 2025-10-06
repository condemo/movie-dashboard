<script setup lang="ts">
import NavMenu from '../components/NavMenu.vue';
import PaginationWidget from '../components/PaginationWidget.vue';
import MovieCard from '../components/MovieCard.vue';
</script>

<template>
  <div>
    <NavMenu />
    <div class="flex flex-col mx-auto text-center h-screen p-3">
      <div class="flex flex-wrap justify-center scroll-smooth space-x-4 space-y-4">
        <div v-for="index in 32" :key="index">
          <MovieCard />
        </div>
      </div>
      <div class="fixed bottom-4 w-screen">
        <PaginationWidget class="" />
      </div>
    </div>
  </div>
</template>
