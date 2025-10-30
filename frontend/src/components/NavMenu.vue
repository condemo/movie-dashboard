<script setup lang="ts">
import ThemeToggle from './ThemeToggle.vue';
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';
import { ref } from 'vue';

type titles = "Todas" | "Favoritas" | "Vistas" | "Recomendadas"

const coreStore = useCoreStore()
const { mediaTotalCount, filter, lastUpdateDate, nextUpdateDate } = storeToRefs(coreStore)
const title = ref<titles>("Todas")

const changeFilter = (fav: boolean, viewed: boolean, recomended: boolean) => {
  filter.value.Fav = fav
  filter.value.Viewed = viewed
  filter.value.Recomended = recomended
  if (fav) {
    title.value = "Favoritas"
  } else if (viewed) {
    title.value = "Vistas"
  } else if (recomended) {
    title.value = "Recomendadas"
  } else {
    title.value = "Todas"
  }
}
</script>

<template>
  <div>
    <div class="navbar bg-base-100 shadow-sm">
      <div class="flex-none">
        <div class="dropdown">
          <div tabindex="0" role="button" class="btn btn-square btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
              class="inline-block h-5 w-5 stroke-current">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </div>
          <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><a @click="changeFilter(false, false, false)">Todo</a></li>
            <li><a @click="changeFilter(true, false, false)">Favoritos</a></li>
            <li><a @click="changeFilter(false, true, false)">Vistos</a></li>
            <li><a @click="changeFilter(false, false, true)">Gus Recomended</a></li>
          </ul>
        </div>
      </div>
      <div class="flex-1">
        <a class="btn btn-ghost text-xl">Movie Dashboard</a>
      </div>
      <div class="navbar-center">
        <h1 class="text-xl font-bold">{{ title }}</h1>
      </div>
      <div class="navbar-end">
        <div class="flex-none">
          <ThemeToggle />
        </div>
        <div class="flex-none">
          <button class="btn btn-ghost w-32">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0 1 18 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0 1 18 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 0 1 6 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M18 18.375v-5.25m0 5.25v-1.5c0-.621.504-1.125 1.125-1.125M18 13.125v1.5c0 .621.504 1.125 1.125 1.125M18 13.125c0-.621.504-1.125 1.125-1.125M6 13.125v1.5c0 .621-.504 1.125-1.125 1.125M6 13.125C6 12.504 5.496 12 4.875 12m-1.5 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M19.125 12h1.5m0 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h1.5m14.25 0h1.5" />
            </svg>
            <span class="text-xl">{{ mediaTotalCount }}</span>
          </button>
        </div>
        <div class="flex flex-col">
          <span class="text-sm">Last Update: {{ lastUpdateDate }}</span>
          <span class="text-sm">Next Update: {{ nextUpdateDate }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
