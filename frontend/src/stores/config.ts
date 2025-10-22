import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { config } from "../../wailsjs/go/models";
import { GetCurrentConfig, UpdateConfig } from "../../wailsjs/go/main/App";

export const useConfigStore = defineStore('config', () => {
  var config = ref<config.Config>()

  const html = document.querySelector("html")

  const setup = async () => {
    config.value = await GetCurrentConfig()
    html?.setAttribute("data-theme", config.value.SelectedTheme)
    watch(() => config.value?.SelectedTheme, async () => {
      console.log("changing config")
      if (config.value) {
        html?.setAttribute("data-theme", config.value.SelectedTheme)
        await UpdateConfig(config.value)
      }
    })
  }
  setup()



  return {
    config
  }
})
