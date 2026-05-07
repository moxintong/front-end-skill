# export-module 组件 API 参考

## 导出按钮 (ExportButton)

### 属性 (Props)

| 属性名 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `code` | String | `''` | **必填**。后端定义的导出任务编码（Export Code），决定了导出逻辑和权限。 |
| `buttonName` | String | `''` | 导出按钮显示的文本。若不设置，可能会根据 `code` 对应的配置显示默认名称。 |
| `isCanExport` | Boolean | `true` | 是否允许点击导出。若为 `false`，点击时会显示提示信息且不执行导出。 |
| `notAllowedExportText` | String | `'请至少选择一条数据'` | 当 `isCanExport` 为 `false` 时点击按钮显示的提示文本。 |
| `extraParams` | Object | `{}` | 导出请求时附加的查询参数对象，如 `{ keyword: 'xxx', date: '...' }`。 |
| `src` | String | `''` | 导出任务列表的地址（iframe src）。若配置了此项，点击按钮可能会跳转或弹窗显示任务列表（视具体实现而定，通常用于 `export-button-list`）。 |
| `size` | String | `'small'` | 按钮尺寸，同 Element UI Button `size` 属性。 |
| `buttonType` | String | `'button'` | 按钮展现形式，可选 `'button'` (按钮) 或 `'text'` (文本链接)。 |
| `actualHostContextPrefix` | String | `''` | 当前主机上下文前缀，用于多环境或微前端场景下的路径修正。 |

### 事件 (Events)

| 事件名 | 参数 | 描述 |
| --- | --- | --- |
| `onEmitSubmit` | `(data)` | 内部事件，用于处理弹窗提交后的逻辑（如字段选择、身份验证等）。通常无需外部监听。 |
| `onEmitCancel` | - | 内部事件，用于处理弹窗取消。 |

---

## 导出任务列表 (ExportButtonList)

### 属性 (Props)

| 属性名 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `src` | String | `''` | **必填**。导出任务列表页面的 URL 地址（通常嵌入在 iframe 中）。 |
| `buttonType` | String | `'button'` | 展现形式，可选 `'button'` (按钮) 或 `'text'` (文本链接)。 |
| `code` | String | `''` | 可选。某些场景下用于获取特定配置。 |

### 方法 (Methods)

| 方法名 | 参数 | 描述 |
| --- | --- | --- |
| `fetchConfig` | - | 获取配置信息（通常在 mounted 时自动调用）。 |

## 注意事项

1.  **依赖注入**：
    - 组件内部依赖 `api/index.js` 中的 `fetchConfigAPI`, `verifyAPI`, `exportAPI` 等接口，请确保网络请求配置正确。
    - 组件依赖 `observable/index.js` 进行状态管理（如 `actualHostContextPrefix`）。

2.  **弹窗机制**：
    - 导出流程可能涉及多个步骤的弹窗（如字段选择 -> 身份验证 -> 导出），这些逻辑封装在 `export-button.vue` 内部，通过 `premiseType` 判断流程。
    - 涉及的 iframe 组件包括 `export-fields`, `export-verify`, `export-name`, `export-not`, `export-async-success`, `export-list`。

3.  **样式**：
    - 组件使用了 `sub-iframe.scss`，请确保样式文件存在且被正确引入。
