<script setup>
import { storeToRefs } from 'pinia';
import { useCoreStore } from '../stores/core';
import { ref } from 'vue';
import LoadingSpinner from './LoadingSpinner.vue';

const coreStore = useCoreStore()
const { selectedMedia: media } = storeToRefs(coreStore)
const imgIsLoaded = ref(false)
const recomendedUpdated = ref(false)

const updateRecomended = async () => {
  await coreStore.updateRecomended()
  recomendedUpdated.value = true
}

</script>

<template>
  <div>
    <dialog id="my_modal_2" class="modal modal-open">
      <div class="modal-box rounded-3xl max-w-none w-1/2">
        <div v-if="media !== undefined" class="flex flex-col space-y-2">
          <img @load="imgIsLoaded = true" :src="media.image" :alt="media.title" v-show="imgIsLoaded">
          <LoadingSpinner v-show="!imgIsLoaded" />
          <h3 class="text-3xl font-bold text-primary">{{ media.title }}</h3>
          <p class="text-2xl text-neutral-content">{{ media.type === 'movie' ? "Película" : "Serie" }}</p>
          <p class="text-secondary">{{ media.genres }}</p>
          <div class="flex flex-row justify-baseline mx-auto space-x-10">
            <p class="text-3xl">{{ media.year || media.firstAir }} </p>
            <div class="flex flex-row space-x-4">
              <div id="viewed-icons">
                <svg v-if="media.viewed" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-primary">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="w-8 h-8 text-neutral">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              </div>
              <div id="fav-icons">
                <svg v-if="!media.fav" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-neutral">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                  class="w-8 h-8 text-primary">
                  <path fill-rule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clip-rule="evenodd" />
                </svg>
              </div>
              <div id="recomended-icons" @click="updateRecomended()">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="w-8 h-8" @mouseleave="recomendedUpdated = false" :class="media.recomended && recomendedUpdated
                    ? 'text-neutral hover:text-success'
                    : !media.recomended && recomendedUpdated
                      ? 'text-success hover:text-neutral'
                      : !recomendedUpdated && media.recomended
                        ? 'text-success hover:text-neutral'
                        : !recomendedUpdated && !media.recomended
                          ? 'text-neutral hover:text-success'
                          : ''
                    ">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
              </div>
            </div>
            <div>
              <p class="text-3xl">{{ media.rating }}</p>
            </div>
          </div>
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
