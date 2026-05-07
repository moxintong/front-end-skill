import { store as portalStore } from '@/submodules/portal/observable'

function normalizePath(path = '') {
  return String(path || '').split('?')[0].replace(/\/+/g, '/')
}

function flattenMenu(menu = []) {
  return menu.reduce((result, item) => {
    result.push(item)
    if (Array.isArray(item.children) && item.children.length) {
      result.push(...flattenMenu(item.children))
    }
    return result
  }, [])
}

export function hasPagePermission(routePath, menu = portalStore.menu) {
  const normalizedRoutePath = normalizePath(routePath)
  if (!normalizedRoutePath) return false

  return flattenMenu(menu).some((item) => normalizePath(item.path) === normalizedRoutePath)
}

export function getButtonPermissionSet(vm) {
  const getterPermissions = vm?.$store?.getters?.permissionKeys || []
  const statePermissions = vm?.$store?.state?.permission?.permissionKeys || []
  const routePermissions = vm?.$route?.meta?.permissionKeys || []
  const globalPermissions = window.__BUTTON_PERMISSION__ || []

  return new Set(
    [...getterPermissions, ...statePermissions, ...routePermissions, ...globalPermissions]
      .map((item) => String(item || '').trim())
      .filter(Boolean),
  )
}

export function hasButtonPermission(vm, permissionKeys, mode = 'some') {
  const keys = []
    .concat(permissionKeys || [])
    .map((item) => String(item || '').trim())
    .filter(Boolean)

  if (keys.length === 0) return true

  const permissionSet = getButtonPermissionSet(vm)

  if (mode === 'every') {
    return keys.every((key) => permissionSet.has(key))
  }

  return keys.some((key) => permissionSet.has(key))
}

