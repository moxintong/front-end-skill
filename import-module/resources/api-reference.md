# import-module 组件 API 参考

## 导入按钮 (ImportButton)

### 属性 (Props)

| 属性名 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `code` | String | `''` | **必填**。后端定义的导入任务配置编码，决定了导入的模板、接口和规则。 |
| `buttonText` | String | `'批量导入'` | 导入按钮显示的文本。 |
| `buttonType` | String | `'default'` | 按钮的样式类型（Element UI），可选 `'primary'`, `'success'`, `'danger'` 等。仅当 `buttonTypeText` 为 `'button'` 时有效。 |
| `buttonTypeText` | String | `'button'` | 按钮的展现形式，可选 `'button'`（默认按钮样式）或 `'text'`（文本链接样式）。 |
| `otherReqInfo` | String | `''` | 导入请求时附带的额外参数（如 `'projectId=123&type=4'`），通常以查询字符串形式传递。 |
| `size` | String | `'small'` | 按钮的尺寸，可选 `'medium'`, `'small'`, `'mini'`。 |
| `actualHostContextPrefix` | String | `''` | 当前主机上下文前缀，用于多环境或微前端场景下的接口路径修正。 |

### 事件 (Events)

| 事件名 | 参数 | 描述 |
| --- | --- | --- |
| `importCallback` | `(data)` | 导入成功后的回调，`data` 为后端返回的导入结果数据。 |
| `closeBaseDialog` | `(isRefresh)` | 弹窗关闭时触发。`isRefresh` 为 `Boolean` 值，若为 `true` 表示导入成功，建议刷新列表；若为 `false` 则仅关闭弹窗。 |

## 注意事项

1.  **依赖注入**：
    - 组件内部依赖 `api/index.js` 中的 `getSimpleInfoByCodeAPI` 等接口，请确保网络请求配置正确。
    - 组件依赖 `observable/index.js` 进行状态管理（如 `actualHostContextPrefix`, `setConfigItem`）。

2.  **弹窗机制**：
    - 导入流程（上传 -> 校验 -> 结果展示）封装在 `import/views/index.vue` 及其子组件中，通过 `ImportButton` 的弹窗展示。
    - 弹窗的关闭逻辑由内部控制，通过 `@closeBaseDialog` 通知父组件是否需要刷新数据。

3.  **样式**：
    - 组件内部使用了 scoped CSS 和 Element UI 样式，确保 Element UI 已正确引入。
