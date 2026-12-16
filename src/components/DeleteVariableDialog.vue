<script setup lang="ts">
import { onMounted, ref } from 'vue'

defineProps<{ value: string }>()
const emit = defineEmits<{ confirm: []; close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" class="delete-variable-dialog" aria-labelledby="delete-variable-title" aria-describedby="delete-variable-description" @cancel.prevent="emit('close')" @keydown.stop>
    <h2 id="delete-variable-title">Delete variable?</h2>
    <p id="delete-variable-description">
      Delete <b>{{ `{{${value}\}\}` }}</b>? Its occurrences in canvas content and any text or button elements left empty will also be removed.
    </p>
    <div class="delete-variable-actions">
      <button type="button" class="variable-add-cancel" autofocus @click="emit('close')">Cancel</button>
      <button type="button" class="variable-add-submit delete-variable-confirm" @click="emit('confirm')">Delete variable</button>
    </div>
  </dialog>
</template>

<style scoped>
.delete-variable-dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  box-sizing: border-box;
  width: min(420px, calc(100% - 32px));
  padding: 20px;
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-r-lg);
  background: var(--cb-bg-panel);
  color: var(--cb-text-1);
  box-shadow: var(--cb-shadow-lg);
  font: inherit;
}
.delete-variable-dialog::backdrop { background: rgb(0 0 0 / 40%); }
.delete-variable-dialog h2 { margin: 0 0 12px; font-size: 14px; }
.delete-variable-dialog p { margin: 0; color: var(--cb-text-2); font-size: 12.5px; line-height: 1.5; }
.delete-variable-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.delete-variable-confirm { padding: 0 12px; background: #dc2626; }
</style>
