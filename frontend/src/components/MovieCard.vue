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
  <div class="card bg-base-100 w-50 h-64 shadow-sm hover:cursor-pointer" :class="mouseHover ? 'image-full' : ''"
    @mouseenter="mouseHover = true" @mouseleave="mouseHover = false" @click="selectMedia">
    <figure>
      <img class="object-contain" :src="media?.thumbnail" :alt="media?.title" />
    </figure>
    <div class="card-body" v-show="mouseHover">
      <h2 class="card-title mx-auto underline decoration-accent">{{ media?.title }}</h2>
      <p>{{
        media?.description
          ? media?.description.substring(0, 150) + "..."
          : ""
      }}</p>
    </div>
  </div>
</template>
