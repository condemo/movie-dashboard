<script setup>

</script>

<template>
  <div>
    <!-- Open the modal using ID.showModal() method -->
    <!-- <button class="btn" onclick="my_modal_2.showModal()">open modal</button> -->
    <dialog id="my_modal_2" class="modal modal-open">
      <div class="modal-box">
        <!-- TODO: Implementar al 'vista' details -->
        <h3 class="text-lg font-bold">Hello!</h3>
        <p class="py-4">Press ESC key or click outside to close</p>
      </div>
      <form method="dialog" class="modal-backdrop">
        <button @click="$emit('close-modal', false)">x</button>
      </form>
    </dialog>
  </div>
</template>
