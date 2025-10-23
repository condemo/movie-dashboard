import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { config } from "../../wailsjs/go/models";
import { GetCurrentConfig, UpdateConfig } from "../../wailsjs/go/main/App";

export const useConfigStore = defineStore('config', () => {
  var config = ref<config.Config>()
  const html = document.querySelector("html")

  const setup = async () => {
    watch(() => config.value?.SelectedTheme, async () => {
      if (config.value) {
        html?.setAttribute("data-theme", config.value.SelectedTheme)
        await UpdateConfig(config.value)
      }
    })
  }
  setup()

  const loadTheme = async () => {
    config.value = await GetCurrentConfig()
    html?.setAttribute("data-theme", config.value.SelectedTheme)
  }

  return {
    config,
    loadTheme
  }
})
