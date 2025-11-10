import { defineStore } from "pinia";
import { computed, reactive, ref, watch } from "vue";
import { types } from "../../wailsjs/go/models";
import { GetData, GetItemsPerPage, UpdateData, UpdateSelectedMedia, GetTotalMediaCount, GetMediaFiltered, GetUpdateDate, ModifySelectedMedia, ModifyMediaByID } from "../../wailsjs/go/main/App";
import { useConfigStore } from "./config";
import { POSITION, TYPE } from "vue-toastification";

type titles = "Todas" | "Favoritas" | "Vistas" | "Recomendadas"

export const useCoreStore = defineStore('core', () => {
  const configStore = useConfigStore()
  const mediaList = ref<types.MediaResume[] | undefined>(undefined)
  const currentPage = ref<number>(0)
  const itemsPerPage = ref<number>(32)
  const selectedMediaID = ref<number>()
  const selectedMedia = ref<types.Media | undefined>(undefined)
  const mediaTotalCount = ref<number>(0)
  const lastUpdateRawDate = ref<number>(0)
  const filter = reactive<types.Filter>({
    Fav: false,
    Viewed: false,
    Recomended: false,
  })
  const title = ref<titles>("Todas")
  const mediaOffset = computed(() => {
    return currentPage.value * itemsPerPage.value
  })
  const totalPages = computed(() => {
    return Math.floor(mediaTotalCount.value / itemsPerPage.value)
  })
  const lastUpdateDate = computed(() => {
    var date = new Date(lastUpdateRawDate.value * 1000)
    var day = date.getUTCDate()
    var month = date.getMonth() + 1
    var year = date.getFullYear()
    return day + '/' + month + '/' + year
  })

  const nextUpdateDate = computed(() => {
    var date = new Date(lastUpdateRawDate.value * 1000)
    var nextDate = new Date(date.getTime() + 10080 * 60000)
    var day = nextDate.getUTCDate()
    var month = nextDate.getMonth() + 1
    var year = nextDate.getFullYear()
    return day + '/' + month + '/' + year
  })

  watch(() => currentPage.value, async () => {
    await updateData()
  })

  watch(() => selectedMediaID.value, async () => {
    if (selectedMediaID.value) {
      selectedMedia.value = undefined
      selectedMedia.value = await UpdateSelectedMedia(selectedMediaID.value)
    }
  })

  watch(filter, async () => {
    if (filter.Fav || filter.Viewed || filter.Recomended) {
      mediaList.value = await GetMediaFiltered(filter, 0)
      if (filter.Fav) {
        title.value = "Favoritas"
      } else if (filter.Viewed) {
        title.value = "Vistas"
      } else if (filter.Recomended) {
        title.value = "Recomendadas"
      } else {
        title.value = "Todas"
      }
    } else {
      mediaList.value = await UpdateData(mediaOffset.value)
      title.value = "Todas"
    }
  })

  const initialSetup = async () => {
    itemsPerPage.value = await GetItemsPerPage()
    mediaTotalCount.value = await GetTotalMediaCount()
    lastUpdateRawDate.value = await GetUpdateDate()
    await getData()
  }
  initialSetup()

  const getData = async () => {
    mediaList.value = await GetData()
  }

  const updateData = async () => {
    mediaList.value = await UpdateData(mediaOffset.value)
  }

  const updateRecomended = async () => {
    if (await ModifySelectedMedia()) {
      if (selectedMedia.value) {
        selectedMedia.value.recomended = !selectedMedia.value.recomended
        mediaList.value?.forEach((value, index, array) => {
          if (value.id === selectedMedia.value?.id) {
            array[index].recomended = !array[index].recomended
          }
        })
        configStore.toast("Actualizado!", {
          type: TYPE.SUCCESS,
        })
      }
    } else {
      configStore.toast("Algo fué mal", {
        type: TYPE.ERROR,
      })
    }
  }

  const updateRecomendedByID = async (id?: number) => {
    if (id) {
      if (await ModifyMediaByID(id)) {
        mediaList.value?.forEach((value, index, array) => {
          if (value.id === id) {
            array[index].recomended = !array[index].recomended
          }
        })
        if (selectedMedia.value?.id === id) {
          selectedMedia.value.recomended = !selectedMedia.value.recomended
        }
      }
    }
  }

  const resetAll = async () => {
    currentPage.value = 0
    selectedMedia.value = undefined
    filter.Fav = false
    filter.Recomended = false
    filter.Viewed = false
    selectedMediaID.value = 0
  }

  return {
    currentPage,
    mediaList,
    mediaOffset,
    filter,
    title,
    selectedMediaID,
    selectedMedia,
    mediaTotalCount,
    totalPages,
    lastUpdateDate,
    nextUpdateDate,
    getData,
    updateData,
    updateRecomended,
    updateRecomendedByID,
    resetAll,
  }
})
