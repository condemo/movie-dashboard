<script setup lang="ts">

</script>

<template>
  <div>
    <div class="navbar bg-base-100 shadow-sm">
      <div class="flex-none">
        <div class="dropdown">
          <div tabindex="0" role="button" class="btn btn-square btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
              class="inline-block h-5 w-5 stroke-current">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </div>
          <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><a>Todo</a></li>
            <li><a>Favoritos</a></li>
            <li><a>Vistos</a></li>
            <li><a>Gus Recomended</a></li>
          </ul>
        </div>
      </div>
      <div class="flex-1">
        <a class="btn btn-ghost text-xl">Movie Dashboard</a>
      </div>
    </div>
  </div>
</template>
