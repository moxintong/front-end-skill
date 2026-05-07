// Router configuration for CRUD module

/**
 * Generate router configuration for CRUD module
 * @param {string} moduleName - Module name (e.g., 'user-management')
 * @param {string} componentPath - Component path (e.g., '@/views/user-management')
 * @returns {Array} Router configuration
 */
export const generateCrudRouter = (moduleName, componentPath) => {
  return [
    {
      path: `/${moduleName}`,
      name: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}`,
      component: () => import(`${componentPath}/index.vue`),
      meta: {
        title: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)} Management`
      }
    },
    {
      path: `/${moduleName}/add`,
      name: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}Add`,
      component: () => import(`${componentPath}/add-edit.vue`),
      meta: {
        title: `Add ${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}`
      }
    },
    {
      path: `/${moduleName}/edit/:id`,
      name: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}Edit`,
      component: () => import(`${componentPath}/add-edit.vue`),
      meta: {
        title: `Edit ${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}`
      }
    },
    {
      path: `/${moduleName}/detail/:id`,
      name: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}Detail`,
      component: () => import(`${componentPath}/detail.vue`),
      meta: {
        title: `${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)} Detail`
      }
    }
  ]
}

/**
 * Example usage in src/router/index.js
 * 
 * import { generateCrudRouter } from './router-config'
 * 
 * const routes = [
 *   // other routes
 *   ...generateCrudRouter('user-management', '@/views/user-management')
 * ]
 */
