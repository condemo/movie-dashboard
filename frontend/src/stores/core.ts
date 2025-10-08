import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import { types } from "../../wailsjs/go/models";
import { GetData } from "../../wailsjs/go/main/App";

export const useCoreStore = defineStore('core', () => {
  const mediaList = ref<types.MediaResume[] | undefined>(undefined)
  const currentPage = ref<number>(0)
  const itemsPerPage = ref<number>(32)
  const mediaOffset = computed(() => {
    return currentPage.value * itemsPerPage.value
  })

  watch(() => currentPage.value, () => {
    console.log(currentPage.value)
    console.log(mediaOffset.value)
  })

  const updateData = async () => {
    mediaList.value = await GetData()
  }
  updateData()

  return {
    currentPage,
    mediaList,
    mediaOffset,
    updateData,
  }
})
