# file-upload 组件 API 参考

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `buttonText` | String | `'上传图片'` | 上传按钮的文本 |
| `limit` | Number | `1` | 允许上传的最大文件数量 |
| `maxFileSize` | Number | `7` | 允许上传的文件大小（单位：MB） |
| `allowedExtensions` | Array | `[]` | 允许上传的文件扩展名列表，如 `['jpg', 'png']` |
| `multiple` | Boolean | `false` | 是否支持多文件选择。开启后无法使用裁剪功能 |
| `isAutoCrop` | Boolean | `false` | 是否开启自动裁剪（仅 `multiple: false` 且文件为图片时有效） |
| `autoCropWidth` | Number | `200` | 裁剪框宽度（像素） |
| `autoCropHeight` | Number | `200` | 裁剪框高度（像素） |
| `fixedNumber` | Array | `[1, 1]` | 裁剪框宽高比例，如 `[16, 9]` |
| `enlarge` | Number | `1` | 裁剪输出图片的放大倍数 |
| `fileList` | Array | `[]` | 已上传文件列表（用于回显），格式：`[{name: 'xx', url: 'xx', id: 'xx'}]` |
| `otherData` | Object | `{}` | 上传时附带的额外参数 |
| `disabled` | Boolean | `false` | 是否禁用上传按钮 |
| `showLimitTooltip` | Boolean | `false` | 是否显示数量限制提示文本 |
| `showSizeTooltip` | Boolean | `false` | 是否显示大小限制提示文本 |
| `showDownload` | Boolean | `false` | 是否在文件列表中显示下载按钮 |
| `needPreviewFile` | Boolean | `false` | 是否需要预览非图片文件（需路由支持） |

## 事件 (Events)

| 事件名 | 参数 | 描述 |
| --- | --- | --- |
| `successCallback` | `(fileList: Array)` | 上传成功后触发，返回当前所有已上传文件的列表 |
| `handleBeforeUpload` | - | 上传前触发（目前仅在内部校验通过后且未真正上传前触发，但在 `beforeUpload` 方法中被注释掉了） |

## 插槽 (Slots)

| 插槽名 | 描述 |
| --- | --- |
| `default` | 无默认插槽，主要内容由配置驱动 |
| `notUpload` | 当 `disabled` 为 `true` 且无文件时显示的自定义内容（替代默认的“未上传”提示） |
| `closeIcon` | 自定义删除文件的图标 |

## 方法 (Methods)

| 方法名 | 参数 | 描述 |
| --- | --- | --- |
| `handleRefreshCrop` | - | 刷新裁剪框（通常在弹窗打开后调用以修正位置） |
| `exportObj` | - | 返回组件实例本身 |

## 注意事项

1.  **裁剪功能限制**：
    - 仅支持单文件上传模式 (`multiple: false`)。
    - 仅支持图片格式文件。
    - 若 `multiple: true`，即使 `isAutoCrop: true` 也会被忽略。

2.  **样式依赖**：
    - 组件依赖 `styles/media-marketing-global-ui.scss` 和 `styles/media-marketing.scss`，请确保这些文件存在且路径正确。

3.  **API 依赖**：
    - 组件依赖 `api/media-marketing.js` 中的上传接口，需确保后端接口路径配置正确（`window.__CONFIG__.requestBaseUrl`）。
