<script setup lang="ts">
import { PropType, ref } from 'vue';
import { types } from '../../wailsjs/go/models';

const mouseHover = ref<boolean>(false)

defineProps({
  media: { type: Object as PropType<types.MediaResume> },
  i: { type: Number },
})
</script>

<template>
  <div class="card bg-base-100 w-50 h-64 shadow-sm" :class="mouseHover ? 'image-full' : ''"
    @mouseenter="mouseHover = true" @mouseleave="mouseHover = false" @click="$emit('open-modal', true)">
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
