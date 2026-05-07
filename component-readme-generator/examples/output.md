# 组件README生成器示例输出

## 示例1：为按钮组件生成README

```markdown
# CustomButton

## 组件说明

自定义按钮组件，基于Element UI的el-button封装，提供统一的按钮样式和行为。

## 组件位置

组件位于项目中的路径：`packages/components/base/button/button.vue`

## 引用方式

```javascript
import CustomButton from '@zkyd/components/base/button/button.vue'
```

## 依赖关系

- 依赖 Element UI 的 el-button 组件

## Props

| 参数名 | 类型 | 默认值 | 说明 | 是否必填 |
|--------|------|--------|------|----------|
| type | String | 'primary' | 按钮类型，可选值：primary、success、warning、danger、info | 否 |
| size | String | 'medium' | 按钮尺寸，可选值：large、medium、small、mini | 否 |
| plain | Boolean | false | 是否为朴素按钮 | 否 |
| round | Boolean | false | 是否为圆角按钮 | 否 |
| circle | Boolean | false | 是否为圆形按钮 | 否 |
| disabled | Boolean | false | 是否禁用 | 否 |
| loading | Boolean | false | 是否加载中状态 | 否 |
| icon | String | '' | 按钮图标类名 | 否 |
| native-type | String | 'button' | 原生type属性 | 否 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 按钮点击事件 | event: MouseEvent |

## Slots

| 插槽名 | 说明 | 默认内容 |
|--------|------|----------|
| default | 按钮内容 | 无 |

## 基础使用

```vue
<template>
  <custom-button @click="handleClick">
    点击按钮
  </custom-button>
</template>

<script>
import CustomButton from '@zkyd/components/base/button/button.vue'

export default {
  components: {
    CustomButton
  },
  methods: {
    handleClick() {
      console.log('按钮被点击')
    }
  }
}
</script>
```

## 高级使用

```vue
<template>
  <div>
    <custom-button type="primary" size="large">
      主要按钮
    </custom-button>
    <custom-button type="success" plain>
      朴素成功按钮
    </custom-button>
    <custom-button type="warning" round>
      圆角警告按钮
    </custom-button>
    <custom-button type="danger" circle icon="el-icon-delete"></custom-button>
    <custom-button type="info" disabled>
      禁用信息按钮
    </custom-button>
    <custom-button loading>
      加载中按钮
    </custom-button>
  </div>
</template>

<script>
import CustomButton from '@zkyd/components/base/button/button.vue'

export default {
  components: {
    CustomButton
  }
}
</script>
```

## 注意事项

- 按钮文本建议不超过10个字符，过长会影响显示效果
- 加载状态下按钮会自动禁用，无需额外设置disabled属性
- 圆形按钮仅支持图标，不支持文本

## 最佳实践

- 根据操作的重要性选择合适的按钮类型
- 表单提交按钮建议使用primary类型
- 危险操作（如删除）建议使用danger类型
- 页面中按钮尺寸应保持一致，通常使用medium尺寸
```

## 示例2：为对话框组件生成README

```markdown
# CustomDialog

## 组件说明

自定义对话框组件，基于Element UI的el-dialog封装，提供统一的对话框样式和行为。

## 组件位置

组件位于项目中的路径：`packages/components/base/dialog/dialog.vue`

## 引用方式

```javascript
import CustomDialog from '@zkyd/components/base/dialog/dialog.vue'
```

## 依赖关系

- 依赖 Element UI 的 el-dialog 组件

## Props

| 参数名 | 类型 | 默认值 | 说明 | 是否必填 |
|--------|------|--------|------|----------|
| visible | Boolean | false | 对话框是否可见 | 是 |
| title | String | '' | 对话框标题 | 否 |
| width | String | '50%' | 对话框宽度 | 否 |
| top | String | '15vh' | 对话框距离顶部的距离 | 否 |
| modal | Boolean | true | 是否显示遮罩层 | 否 |
| modal-append-to-body | Boolean | true | 遮罩层是否插入至body元素上 | 否 |
| append-to-body | Boolean | false | 对话框是否插入至body元素上 | 否 |
| lock-scroll | Boolean | true | 是否锁定 body 滚动 | 否 |
| custom-class | String | '' | 对话框的自定义类名 | 否 |
| close-on-click-modal | Boolean | true | 是否可以通过点击遮罩层关闭对话框 | 否 |
| close-on-press-escape | Boolean | true | 是否可以通过按下 ESC 关闭对话框 | 否 |
| show-close | Boolean | true | 是否显示关闭按钮 | 否 |
| before-close | Function | null | 关闭前的回调，会暂停对话框的关闭 | 否 |
| center | Boolean | false | 是否垂直居中 | 否 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| open | 对话框打开的回调 | 无 |
| opened | 对话框打开动画结束后的回调 | 无 |
| close | 对话框关闭的回调 | 无 |
| closed | 对话框关闭动画结束后的回调 | 无 |

## Slots

| 插槽名 | 说明 | 默认内容 |
|--------|------|----------|
| default | 对话框内容 | 无 |
| title | 对话框标题 | 无 |
| footer | 对话框底部按钮 | 确定和取消按钮 |

## 基础使用

```vue
<template>
  <div>
    <custom-button @click="dialogVisible = true">
      打开对话框
    </custom-button>
    <custom-dialog
      v-model="dialogVisible"
      title="提示"
    >
      <span>这是一段内容</span>
    </custom-dialog>
  </div>
</template>

<script>
import CustomButton from '@zkyd/components/base/button/button.vue'
import CustomDialog from '@zkyd/components/base/dialog/dialog.vue'

export default {
  components: {
    CustomButton,
    CustomDialog
  },
  data() {
    return {
      dialogVisible: false
    }
  }
}
</script>
```

## 高级使用

```vue
<template>
  <div>
    <custom-button @click="dialogVisible = true">
      打开自定义对话框
    </custom-button>
    <custom-dialog
      v-model="dialogVisible"
      title="自定义对话框"
      width="80%"
      :before-close="handleClose"
    >
      <template #title>
        <div class="custom-title">
          <i class="el-icon-sunny"></i>
          <span>自定义标题</span>
        </div>
      </template>
      <div>
        <p>这是对话框的内容部分</p>
        <p>可以包含任意组件和内容</p>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <custom-button @click="dialogVisible = false">
            取消
          </custom-button>
          <custom-button type="primary" @click="handleConfirm">
            确定
          </custom-button>
        </div>
      </template>
    </custom-dialog>
  </div>
</template>

<script>
import CustomButton from '@zkyd/components/base/button/button.vue'
import CustomDialog from '@zkyd/components/base/dialog/dialog.vue'

export default {
  components: {
    CustomButton,
    CustomDialog
  },
  data() {
    return {
      dialogVisible: false
    }
  },
  methods: {
    handleClose(done) {
      this.$confirm('确认关闭吗？')
        .then(() => {
          done()
        })
        .catch(() => {})
    },
    handleConfirm() {
      // 处理确认逻辑
      this.dialogVisible = false
    }
  }
}
</script>

<style scoped>
.custom-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
```

## 注意事项

- 对话框内容不宜过多，否则会影响用户体验
- 复杂的表单建议使用抽屉组件（CustomDrawer）
- before-close 回调函数必须调用 done() 才能关闭对话框

## 最佳实践

- 简单的确认操作使用默认的 footer 插槽
- 复杂的操作建议自定义 footer 插槽
- 对话框标题应简洁明了，反映对话框的用途
- 对话框宽度应根据内容合理设置，一般不超过屏幕宽度的80%
```