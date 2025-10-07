<script setup lang="ts">
import NavMenu from '../components/NavMenu.vue';
import PaginationWidget from '../components/PaginationWidget.vue';
import MovieCard from '../components/MovieCard.vue';
import { GetData, UpdateData } from '../../wailsjs/go/main/App'
import { types } from '../../wailsjs/go/models'
import { onMounted, ref } from 'vue';

const data = ref<types.MediaResume[] | null>(null)

onMounted(async () => {
  data.value = await GetData()
  console.log(data)
})

const updateData = async () => {
  data.value = await UpdateData(5, 6)
  console.log(data.value)
}

</script>

<template>
  <div>
    <NavMenu />
    <div class="flex flex-col mx-auto text-center h-screen p-3">
      <button class="btn btn-primary" @click="updateData()">TEST</button>
      <div class="flex flex-wrap justify-center scroll-smooth space-x-4 space-y-4">
        <div v-for="index in 32" :key="index">
          <MovieCard />
        </div>
      </div>
      <!-- TODO: Borrar-->
      <div class="fixed bottom-4 w-screen">
        <PaginationWidget />
      </div>
    </div>
  </div>
</template>
