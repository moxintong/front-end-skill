import Vue from 'vue'
import { hasButtonPermission } from './permission-utils.template'

function normalizeBinding(binding = {}) {
  if (Array.isArray(binding.value)) {
    return {
      permissionKeys: binding.value,
      mode: 'some',
      fallback: 'remove',
    }
  }

  if (typeof binding.value === 'string') {
    return {
      permissionKeys: [binding.value],
      mode: 'some',
      fallback: 'remove',
    }
  }

  return {
    permissionKeys: binding.value?.permissionKeys || [],
    mode: binding.value?.mode || 'some',
    fallback: binding.value?.fallback || 'remove',
    tooltip: binding.value?.tooltip || '暂无权限',
  }
}

function applyDeniedState(el, options) {
  if (options.fallback === 'disable') {
    el.disabled = true
    el.classList.add('is-disabled')
    el.setAttribute('title', options.tooltip || '暂无权限')
    return
  }

  if (el.parentNode) {
    el.parentNode.removeChild(el)
  }
}

function updatePermission(el, binding, vnode) {
  const options = normalizeBinding(binding)
  const vm = vnode.context
  const passed = hasButtonPermission(vm, options.permissionKeys, options.mode)

  if (!passed) {
    applyDeniedState(el, options)
  }
}

Vue.directive('permission', {
  inserted(el, binding, vnode) {
    updatePermission(el, binding, vnode)
  },
  update(el, binding, vnode) {
    updatePermission(el, binding, vnode)
  },
})

