// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EditVariableModal from './EditVariableModal.vue'

const variable = { value: 'customer', name: 'Customer', desc: 'Custom variable' }

describe('variable dialog mode', () => {
  it.each([
    [{ ...variable, value: '' }, 'New variable', 'Add variable'],
    [variable, 'Edit variable', 'Save variable'],
  ])('shows the correct title and action', (initial, title, action) => {
    const wrapper = mount(EditVariableModal, {
      props: { variable: initial, existingValues: [] },
      global: { stubs: { Icon: true } },
    })
    expect(wrapper.get('#evm-title').text()).toBe(title)
    expect(wrapper.get('button[type="submit"]').text()).toBe(action)
    wrapper.unmount()
  })
})
