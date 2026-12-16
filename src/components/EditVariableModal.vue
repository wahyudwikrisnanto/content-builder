<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Icon from '../icons/Icon.vue'
import { VARIABLE_TYPES } from '../types'
import type { BuilderVariable, VariableType } from '../types'

const props = defineProps<{ variable?: BuilderVariable; existingValues: string[] }>()
const emit = defineEmits<{ save: [variable: BuilderVariable]; close: [] }>()
const isEditing = !!props.variable?.value
const initialVariable: BuilderVariable = props.variable ?? { value: '', name: '', desc: 'Custom variable' }
const value = ref(initialVariable.value)
const name = ref(initialVariable.name)
const type = ref<VariableType>(initialVariable.type ?? 'text')
const inputRef = ref<HTMLInputElement | null>(null)
const error = () => {
  const trimmed = value.value.trim()
  if (!trimmed) return 'Value is required'
  if (!/^[a-z_]+$/.test(trimmed)) return 'Use lowercase letters and underscores only'
  return props.existingValues.includes(trimmed) && trimmed !== initialVariable.value ? 'Already exists' : ''
}
function submit(): void {
  const trimmed = value.value.trim()
  if (error()) return
  emit('save', { ...initialVariable, value: trimmed, name: name.value.trim() || trimmed, type: type.value })
}
function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  inputRef.value?.focus()
})
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="evm-backdrop" @mousedown.self="emit('close')">
    <form class="evm-panel" role="dialog" aria-modal="true" aria-labelledby="evm-title" @submit.prevent="submit">
      <header class="evm-header">
        <span id="evm-title">{{ isEditing ? 'Edit variable' : 'New variable' }}</span>
        <button class="evm-close" type="button" aria-label="Close" @click="emit('close')">×</button>
      </header>
      <div class="evm-body">
        <label class="variable-field">
          <span class="variable-field-label">Value</span>
          <input ref="inputRef" v-model="value" :class="['variable-field-input', { invalid: !!error() }]" type="text" autocomplete="off" spellcheck="false" />
          <span v-if="error()" class="variable-field-error">{{ error() }}</span>
        </label>
        <label class="variable-field">
          <span class="variable-field-label">Name</span>
          <input v-model="name" class="variable-field-input" type="text" autocomplete="off" />
        </label>
        <div class="variable-field">
          <span class="variable-field-label">Type</span>
          <div class="variable-type-group" role="radiogroup">
            <button
              v-for="item in VARIABLE_TYPES"
              :key="item"
              type="button"
              role="radio"
              :aria-checked="type === item"
              :class="['variable-type-option', { active: type === item }]"
              @click="type = item"
            >{{ item }}</button>
          </div>
        </div>
      </div>
      <footer class="evm-footer">
        <button class="variable-add-cancel" type="button" @click="emit('close')">Cancel</button>
        <button class="variable-add-submit" type="submit" :disabled="!!error()">
          <Icon :name="isEditing ? 'check' : 'plus'" :size="14" /> {{ isEditing ? 'Save variable' : 'Add variable' }}
        </button>
      </footer>
    </form>
  </div>
</template>

<style scoped>
.evm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgb(0 0 0 / 40%);
}
.evm-panel {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: min(420px, 100%);
  max-height: min(560px, 90vh);
  overflow: auto;
  border: 1px solid var(--cb-border);
  border-radius: var(--cb-r-lg);
  background: var(--cb-bg-panel);
  box-shadow: var(--cb-shadow-lg);
  color: var(--cb-text);
  font: inherit;
}
.evm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  padding: 0 16px;
  border-bottom: 1px solid var(--cb-border);
  font-size: 14px;
  font-weight: 600;
}
.evm-close {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 0;
  border-radius: var(--cb-r-sm);
  background: transparent;
  color: var(--cb-text-2);
  font: inherit;
  font-size: 18px;
  cursor: pointer;
}
.evm-close:hover { background: var(--cb-bg-active); color: var(--cb-text); }
.evm-body { display: flex; flex-direction: column; gap: 10px; padding: 12px; }
.evm-footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px; border-top: 1px solid var(--cb-border); }
.evm-footer .variable-add-submit { flex: 0 1 auto; padding-inline: 12px; }
.evm-footer .variable-add-cancel { background: var(--cb-bg-panel); }
.evm-footer .variable-add-submit:disabled { opacity: .35; cursor: not-allowed; }
@media (max-width: 480px) {
  .evm-panel { width: 100%; }
  .evm-body { padding: 16px; }
}
</style>
