<script setup lang="ts">
import { PropType, ref } from 'vue';
import { types } from '../../wailsjs/go/models';
import { useCoreStore } from '../stores/core';
import { storeToRefs } from 'pinia';

const coreStore = useCoreStore()
const { selectedMediaID } = storeToRefs(coreStore)
const mouseHover = ref<boolean>(false)

const props = defineProps({
  media: { type: Object as PropType<types.MediaResume> },
  i: { type: Number },
})
const emits = defineEmits(['open-modal'])
const selectMedia = () => {
  selectedMediaID.value = props.media?.id
  emits('open-modal', true)

}
</script>

<template>
  <div :class="media?.recomended ? 'border-4 border-success' : ''">
    <div class="card bg-base-100 w-50 h-64 shadow-sm hover:cursor-pointer" :class="mouseHover ? 'image-full' : ''"
      @mouseenter="mouseHover = true" @mouseleave="mouseHover = false" @click="selectMedia">
      <figure>
        <img class="object-contain" :src="media?.thumbnail" :alt="media?.title" />
      </figure>
      <div class="card-body relative" v-show="mouseHover">
        <h2 class="card-title mx-auto underline decoration-accent">{{ media?.title }}</h2>
        <p>{{
          media?.description
            ? media?.description.substring(0, 150) + "..."
            : ""
        }}</p>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
          class="w-10 h-10 absolute right-2 bottom-2 z-100"
          :class="media?.recomended ? 'text-success hover:text-neutral' : 'text-neutral hover:text-primary'"
          @click.stop="coreStore.updateRecomendedByID(media?.id)">
          <path fill-rule="evenodd"
            d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
            clip-rule="evenodd" />
        </svg>
      </div>
    </div>
  </div>
</template>
