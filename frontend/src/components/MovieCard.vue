<script setup lang="ts">
import { PropType } from 'vue';
import { types } from '../../wailsjs/go/models';

defineProps({
  media: { type: Object as PropType<types.MediaResume> }
})
</script>

<template>
  <div class="card bg-base-100 image-full w-50 h-80 shadow-sm">
    <figure>
      <img :src="media?.thumbnail" :alt="media?.title" />
    </figure>
    <div class="card-body">
      <h2 class="card-title mx-auto underline decoration-accent">{{ media?.title }}</h2>
      <p>{{
        media?.description
          ? media?.description.substring(0, 150) + " ..."
          : "" }}</p>
    </div>
  </div>
</template>
