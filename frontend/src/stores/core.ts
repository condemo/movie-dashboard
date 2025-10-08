import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import { types } from "../../wailsjs/go/models";
import { GetData, GetItemsPerPage, UpdateData } from "../../wailsjs/go/main/App";

export const useCoreStore = defineStore('core', () => {
  const mediaList = ref<types.MediaResume[] | undefined>(undefined)
  const currentPage = ref<number>(0)
  const itemsPerPage = ref<number>(32)
  const mediaOffset = computed(() => {
    return currentPage.value * itemsPerPage.value
  })

  // TODO: borrar
  watch(() => currentPage.value, () => {
    console.log(currentPage.value)
    console.log(mediaOffset.value)
  })

  const initialSetup = async () => {
    itemsPerPage.value = await GetItemsPerPage()
    await getData()
  }
  initialSetup()

  const getData = async () => {
    mediaList.value = await GetData()
  }

  const updateData = async () => {
    mediaList.value = await UpdateData(mediaOffset.value)
  }

  return {
    currentPage,
    mediaList,
    mediaOffset,
    getData,
    updateData,
  }
})
