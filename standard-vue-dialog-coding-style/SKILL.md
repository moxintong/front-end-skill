---
name: "standard-vue-dialog-coding-style"
description: "生成标准 Element UI 弹窗（Head/Body/Footer）。当新增或重构弹窗时调用，含默认标题/宽度、遮罩不关闭、提交loading与回调、可嵌入Body组件。"
---

# Standard Vue Dialog Coding Style

## 目标
- 提供一套在 Vue2 + Element UI 中编写标准弹窗的模板与规范。
- 统一 Head/Body/Footer 分区、交互与回调，降低弹窗实现的重复成本。

## 何时使用
- 当页面需要新增或重构弹窗（dialog），并希望具备：
  - 默认标题“弹窗”、默认宽度“500px”
  - 点击空白处不关闭、Esc 不关闭
  - Head 同时显示标题与关闭图标
  - Body 可嵌入业务组件或使用插槽
  - Footer 可开关，包含“取消/确定（提交）”，提交支持异步 loading、成功/失败提示与回调

## 规范与约定
- Head：显示标题与关闭图标；屏蔽遮罩点击关闭与 Esc 关闭。
- Body：支持两种用法：
  1) 通过 `bodyComponent` + `bodyProps` 动态嵌入组件
  2) 使用默认插槽
- Footer：可通过 `showFooter` 控制；“确定”按钮走 `submit()` 异步逻辑，loading 在提交期间显示，成功/失败均解除。
- 事件回调：
  - `confirm-success` / `confirm-fail` / `cancel-success` / `close`
- 入口方法：
  - 父组件提供 `openDialogExample()` 打开弹窗
  - 使用 `showDialog(Boolean)` 控制显隐

## 标准弹窗组件：StandardVueDialog.vue

```vue
<template>
  <el-dialog
    :visible.sync="visibleLocal"
    :title="title"
    :width="width"
    :append-to-body="appendToBody"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    custom-class="standard-dialog"
    @close="handleClose"
  >
    <!-- Body：插槽或动态组件 -->
    <div class="dialog-body">
      <slot v-if="!bodyComponent"></slot>
      <component
        v-else
        :is="bodyComponent"
        v-bind="bodyProps"
        @closeBaseDialog="handleClose"
      />
    </div>

    <!-- Footer：取消/确定（提交） -->
    <div class="dialog-footer" v-if="showFooter">
      <el-button @click="handleCancel" :disabled="confirmLoading">取消</el-button>
      <el-button type="primary" @click="handleConfirm" :loading="confirmLoading">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import CustomMessage from '@/components/base/message/message.js'

export default {
  name: 'StandardVueDialog',
  props: {
    visible: { type: Boolean, default: false },
    title: { type: String, default: '弹窗' },
    width: { type: String, default: '500px' },
    showFooter: { type: Boolean, default: true },
    appendToBody: { type: Boolean, default: true },
    submit: { type: Function, default: null },
    bodyComponent: { type: [Object, String], default: null },
    bodyProps: { type: Object, default: () => ({}) }
  },
  data() {
    return {
      visibleLocal: this.visible,
      confirmLoading: false
    }
  },
  watch: {
    visible(val) { this.visibleLocal = val },
    visibleLocal(val) { this.$emit('update:visible', val) }
  },
  methods: {
    openDialog() { this.visibleLocal = true },
    closeDialog() { this.visibleLocal = false; this.$emit('close') },
    handleClose() { this.closeDialog() },
    handleCancel() { this.closeDialog(); this.$emit('cancel-success') },
    async handleConfirm() {
      if (this.confirmLoading) return
      if (typeof this.submit !== 'function') { CustomMessage.warning('未提供提交方法'); return }
      try {
        this.confirmLoading = true
        await this.submit()
        CustomMessage.success('提交成功')
        this.$emit('confirm-success')
        this.closeDialog()
      } catch (err) {
        CustomMessage.error(err?.message || '提交失败')
        this.$emit('confirm-fail', err)
      } finally {
        this.confirmLoading = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.standard-dialog {
  border-radius: 12px;

  .el-dialog__header {
    padding: 12px;

    .el-dialog__title {
      font-size: 16px; line-height: 24px; color: #262a33;
    }
  }

  .dialog-footer {
    padding: 12px;

    :deep {
      .el-button {
        min-width: 90px;
        padding: 8px 20px;
        height: 32px;
        border-radius: 8px;
      }
    }
  }
}
</style>
```

## Body 示例组件：DialogBodyDemo.vue

```vue
<template>
  <div class="demo-body">
    <div class="note">此区域为 Body 示例组件，可替换为实际业务组件。</div>
  </div>
</template>
<script>
export default {
  name: 'DialogBodyDemo',
  props: { value: { type: Object, default: () => ({}) } },
  data() { return { form: { name: '', desc: '' } } },
  mounted() { this.form = { ...this.value } },
  methods: {
    requestClose() { this.$emit('closeBaseDialog') },
    getFormData() { return { ...this.form } }
  }
}
</script>
<style scoped lang="scss">
.demo-body .note { margin-top: 8px; color: #999; font-size: 12px; }
</style>
```

## 父页面示例（入口/属性/方法/回调）

```vue
<template>
  <div class="page">
    <el-button type="primary" @click="openDialogExample">打开弹窗</el-button>
    <standard-vue-dialog
      :visible.sync="showDialog"
      :title="dialogTitle"
      :width="dialogWidth"
      :show-footer="showFooter"
      :submit="onSubmit"
      :body-component="bodyComponent"
      :body-props="bodyProps"
      @confirm-success="onConfirmSuccess"
      @confirm-fail="onConfirmFail"
      @cancel-success="onCancelSuccess"
      @close="onClosed"
    />
  </div>
</template>
<script>
import StandardVueDialog from './StandardVueDialog.vue'
import DialogBodyDemo from './DialogBodyDemo.vue'
import CustomMessage from '@/components/base/message/message.js'
export default {
  name: 'DialogEntryExample',
  components: { StandardVueDialog },
  data() {
    return {
      showDialog: false,
      dialogTitle: '弹窗',
      dialogWidth: '500px',
      showFooter: true,
      bodyComponent: DialogBodyDemo,
      bodyProps: { value: { name: '默认名称', desc: '' } }
    }
  },
  methods: {
    openDialogExample() { this.showDialog = true },
    onClosed() {},
    onSubmit: async function () {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return true
    },
    onConfirmSuccess() { CustomMessage.success('提交成功（回调）') },
    onConfirmFail(err) { CustomMessage.error(err?.message || '提交失败（回调）') },
    onCancelSuccess() { CustomMessage.warning('已取消') }
  }
}
</script>
```

## 使用步骤
1. 在页面或组件中引入 `StandardVueDialog`。
2. 准备 `showDialog`、`openDialogExample()` 与 `submit()` 方法。
3. Body 区域按需选择：插槽或 `bodyComponent` 动态组件。
4. 绑定回调事件：`confirm-success`、`confirm-fail`、`cancel-success`、`close`。
5. 按需修改标题与宽度（默认：弹窗 / 500px）。
