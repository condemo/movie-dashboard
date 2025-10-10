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

  watch(() => currentPage.value, async () => {
    await updateData()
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
    // TODO: borrar
    console.log(mediaList.value)
  }

  return {
    currentPage,
    mediaList,
    mediaOffset,
    getData,
    updateData,
  }
})
