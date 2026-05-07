---
name: "composition-api-refactor"
description: "辅助将 Vue2 Options API 组件重构为 Vue3 Composition API (<script setup>) 语法。在用户要求重构、升级旧组件或转换 Vue 组件写法时调用。"
---

# Vue2 到 Vue3 Composition API 重构指南

本 Skill 旨在帮助开发者将传统的 Vue2 Options API 组件，平滑、标准地重构为 Vue3 推荐的 `<script setup>` Composition API 语法。

## 一、 重构核心原则与执行顺序

在进行代码转换时，必须**保持原组件的业务逻辑完全不变**，仔细阅读当前文件上下文。请严格按照以下**顺序**和原则进行重构，做到谨慎处理：

1. **统一采用 `<script setup>`**：所有的响应式变量、函数、组件导入，直接在顶层声明，无需 `return`。
2. **声明 Props 和 Emits**（优先处理）：
   - 使用宏 `defineProps` 和 `defineEmits` 进行声明。
3. **状态转换 (`ref` vs `reactive`)**（处理 `data`）：
   - 基础类型（String, Number, Boolean）统一使用 `ref`。
   - 复杂的对象、表单数据结构建议使用 `reactive`，或者使用 `ref` 并在取值时加上 `.value`。
4. **计算属性与监听器**（处理 `computed` 和 `watch`）：
   - `computed` 属性转换为 `computed(() => ...)`。
   - `watch` / `watchEffect` 替代原来的 `watch` 对象。
5. **方法转换**（处理 `methods`）：
   - 将原 `methods` 中的函数逐一转换为箭头函数或普通函数声明。
6. **生命周期钩子替换**：
   - `created` / `beforeCreate` -> 逻辑直接写在 `<script setup>` 顶层。
   - `mounted` -> 放入 `onMounted` 内部。
   - `destroyed` -> 放入 `onUnmounted` 内部。
7. **上下文 (`this`) 的安全移除**：
   - Composition API 中没有 `this`，所有的变量、方法需直接调用。
   - 路由 (`useRoute`, `useRouter`)、状态 (`useStore`) 等外部上下文均需通过导入的 Hook 函数重新获取并分配变量。

---

## 二、 核心语法转换映射表

| Vue2 Options API | Vue3 `<script setup>` |
| :--- | :--- |
| `data() { return { a: 1 } }` | `const a = ref(1);` 或 `const state = reactive({ a: 1 });` |
| `methods: { doSomething() {} }` | `const doSomething = () => {};` |
| `computed: { doubleA() { return this.a * 2 } }` | `const doubleA = computed(() => a.value * 2);` |
| `watch: { a(newVal) { ... } }` | `watch(a, (newVal) => { ... });` |
| `mounted() { ... }` | `onMounted(() => { ... });` |
| `props: { msg: String }` | `const props = defineProps({ msg: String });` |
| `this.$emit('update')` | `const emit = defineEmits(['update']); emit('update');` |
| `components: { Child }` | `import Child from './Child.vue';` (自动注册) |
| `this.$route` / `this.$router` | `import { useRoute, useRouter } from 'vue-router'; const route = useRoute();` |

---

## 三、 重构实战示例

### 1. 改造前：Vue2 Options API
```html
<template>
  <div class="user-card">
    <h2>{{ title }}</h2>
    <p>用户名: {{ userInfo.name }}</p>
    <p>年龄: {{ userInfo.age }}</p>
    <p>是否成年: {{ isAdult ? '是' : '否' }}</p>
    <button @click="incrementAge">增加年龄</button>
    <button @click="handleSave">保存</button>
  </div>
</template>

<script>
import { getUser, saveUser } from '@/api/user';

export default {
  name: 'UserCard',
  props: {
    userId: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      title: '用户信息',
      userInfo: {
        name: '',
        age: 0
      }
    };
  },
  computed: {
    isAdult() {
      return this.userInfo.age >= 18;
    }
  },
  watch: {
    userId: {
      handler(newId) {
        if (newId) this.fetchData();
      },
      immediate: true
    }
  },
  methods: {
    async fetchData() {
      try {
        const res = await getUser(this.userId);
        this.userInfo = res.data;
      } catch (error) {
        console.error(error);
      }
    },
    incrementAge() {
      this.userInfo.age += 1;
    },
    async handleSave() {
      await saveUser(this.userInfo);
      this.$emit('save-success', this.userInfo);
    }
  }
};
</script>
```

### 2. 改造后：Vue3 Composition API (`<script setup>`)

```html
<template>
  <div class="user-card">
    <h2>{{ title }}</h2>
    <p>用户名: {{ userInfo.name }}</p>
    <p>年龄: {{ userInfo.age }}</p>
    <p>是否成年: {{ isAdult ? '是' : '否' }}</p>
    <button @click="incrementAge">增加年龄</button>
    <button @click="handleSave">保存</button>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue';
import { getUser, saveUser } from '@/api/user';

// 1. Props 和 Emits 声明
const props = defineProps({
  userId: {
    type: Number,
    required: true
  }
});
const emit = defineEmits(['save-success']);

// 2. 响应式数据声明 (data)
const title = ref('用户信息');
const userInfo = reactive({
  name: '',
  age: 0
});

// 3. 计算属性 (computed)
const isAdult = computed(() => userInfo.age >= 18);

// 4. 方法定义 (methods)
const fetchData = async () => {
  try {
    const res = await getUser(props.userId);
    // reactive 对象更新属性
    Object.assign(userInfo, res.data);
  } catch (error) {
    console.error(error);
  }
};

const incrementAge = () => {
  userInfo.age += 1;
};

const handleSave = async () => {
  await saveUser(userInfo);
  emit('save-success', userInfo);
};

// 5. 监听器 (watch)
watch(
  () => props.userId,
  (newId) => {
    if (newId) fetchData();
  },
  { immediate: true }
);
</script>
```

---

## 四、 常见踩坑与注意事项

1. **响应式解构丢失**：
   切勿直接解构 `props`（如 `const { userId } = props`），这会丢失响应式。若需解构，请使用 Vue3 提供的 `toRefs` 或直接在模板中使用 `props.userId`。
   
2. **`reactive` 的重新赋值**：
   不能直接将整个新对象赋值给 `reactive` 变量（如 `userInfo = res.data` 会丢失响应式代理）。应使用 `Object.assign(userInfo, res.data)`，或者直接将数据声明为 `const userInfo = ref({})`，然后通过 `userInfo.value = res.data` 进行赋值。

3. **路由和状态库的获取**：
   在 Options API 中，常常使用 `this.$route` 和 `this.$store`。在 `<script setup>` 中，需要显式导入：
   ```javascript
   import { useRoute, useRouter } from 'vue-router';
   const route = useRoute();
   const router = useRouter();
   ```

4. **模板引用的使用 (`ref`)**：
   Vue2 中的 `this.$refs.myRef`，在 Vue3 中需声明同名的 ref 变量：
   ```html
   <template><div ref="myDiv"></div></template>
   <script setup>
   import { ref, onMounted } from 'vue';
   const myDiv = ref(null); // 变量名必须与模板 ref 属性一致
   
   onMounted(() => {
     console.log(myDiv.value);
   });
   </script>
   ```