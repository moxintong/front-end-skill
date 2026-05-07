# standard-permission-guard 参考约定

项目锚点：

- `qytalent/src/submodules/portal/config/permission.js`
- `qytalent-website/src/submodules/portal/config/permission.js`
- `qytalent/src/submodules/portal/observable/index.js`
- `qytalent-website/src/submodules/portal/observable/index.js`

现状结论：

- 门户菜单数据来自 `/auth/menuItem.do?action=list`
- 菜单会落到 `store.menu`
- 项目当前没有现成 `v-permission` 与 `NoPermission`

推荐落地：

- 页面级权限优先复用 `store.menu`
- 按钮级权限优先从 Vuex getter、state、route.meta 或 `window.__BUTTON_PERMISSION__` 读取
- 页面无权限走整页提示，按钮无权限走隐藏或禁用

