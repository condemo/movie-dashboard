import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import { types } from "../../wailsjs/go/models";
import { GetData, GetItemsPerPage, UpdateData, UpdateSelectedMedia, GetTotalMediaCount } from "../../wailsjs/go/main/App";

export const useCoreStore = defineStore('core', () => {
  const mediaList = ref<types.MediaResume[] | undefined>(undefined)
  const currentPage = ref<number>(0)
  const itemsPerPage = ref<number>(32)
  const selectedMediaID = ref<number>()
  const selectedMedia = ref<types.Media | undefined>(undefined)
  const mediaTotalCount = ref<number>(0)
  const mediaOffset = computed(() => {
    return currentPage.value * itemsPerPage.value
  })
  const totalPages = computed(() => {
    return Math.floor(mediaTotalCount.value / itemsPerPage.value)
  })

  watch(() => currentPage.value, async () => {
    await updateData()
  })

  watch(() => selectedMediaID.value, async () => {
    if (selectedMediaID.value) {
      selectedMedia.value = await UpdateSelectedMedia(selectedMediaID.value)
    }
  })

  const initialSetup = async () => {
    itemsPerPage.value = await GetItemsPerPage()
    mediaTotalCount.value = await GetTotalMediaCount()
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
    selectedMediaID,
    selectedMedia,
    mediaTotalCount,
    totalPages,
    getData,
    updateData,
  }
})
