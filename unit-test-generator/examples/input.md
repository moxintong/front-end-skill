```vue
<template>
  <div class="user-card">
    <h2>{{ title }}</h2>
    <div v-if="user" class="user-info">
      <slot name="avatar">
        <img :src="user.avatar" alt="avatar" class="avatar" />
      </slot>
      <div class="details">
        <p>姓名：{{ fullName }}</p>
        <p>年龄：{{ user.age }}</p>
        <p>邮箱：{{ user.email }}</p>
      </div>
    </div>
    <div v-else class="no-user">暂无用户信息</div>
    <button @click="handleEdit" class="edit-btn" :disabled="!user">{{ editDisabled">编辑</button>
  </div>
</template>

<script>
export default {
  name: 'UserCard',
  props: {
    title: {
      type: String,
      default: '用户信息'
    },
    user: {
      type: Object,
      default: null
    },
    editable: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isEditing: false
    };
  },
  computed: {
    fullName() {
      if (!this.user) return '';
      return `${this.user.firstName} ${this.user.lastName}`;
    },
    editDisabled() {
      return !this.editable || !this.user;
    }
  },
  watch: {
    user(newVal) {
      if (newVal) {
        this.$emit('user-loaded', newVal);
      }
    }
  },
  methods: {
    handleEdit() {
      if (!this.user) return;
      this.isEditing = true;
      this.$emit('edit', this.user);
    },
    reset() {
      this.isEditing = false;
    }
  }
};
</script>

<style scoped>
.user-card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
```
