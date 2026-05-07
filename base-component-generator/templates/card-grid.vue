<template>
  <div class="mc-card-grid">
    <div class="mc-card-grid__header">
      <slot name="header"></slot>
    </div>
    <div v-if="items && items.length" class="mc-card-grid__list" :style="gridStyle">
      <div
        v-for="(item, index) in items"
        :key="getItemKey(item, index)"
        class="mc-card-grid__item"
        :class="[cardClass, isDisabled(item) ? 'is-disabled' : '']"
        :style="cardStyle"
        @click="onItemClick(item, index)"
      >
        <slot name="item" :item="item" :index="index">
          <div class="mc-card-grid__title">{{ getField(item, titleField) }}</div>
          <div class="mc-card-grid__desc">{{ getField(item, descField) }}</div>
          <slot name="item-extra" :item="item" :index="index"></slot>
        </slot>
      </div>
    </div>
    <div v-else class="mc-card-grid__empty">
      <slot name="empty">
        <div class="mc-card-grid__empty-text">{{ emptyText }}</div>
      </slot>
    </div>
    <div class="mc-card-grid__footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CardGrid',
  props: {
    items: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Number,
      default: 3
    },
    gap: {
      type: [Number, String],
      default: 16
    },
    itemKey: {
      type: [String, Function],
      default: 'id'
    },
    cardClass: {
      type: [String, Array, Object],
      default: ''
    },
    cardStyle: {
      type: [String, Object, Array],
      default: ''
    },
    disabledKey: {
      type: String,
      default: ''
    },
    titleField: {
      type: String,
      default: 'title'
    },
    descField: {
      type: String,
      default: 'desc'
    },
    emptyText: {
      type: String,
      default: '暂无数据'
    }
  },
  computed: {
    gridStyle() {
      const g = typeof this.gap === 'number' ? this.gap + 'px' : this.gap
      return {
        gridTemplateColumns: `repeat(${this.columns}, 1fr)`,
        columnGap: g,
        rowGap: g
      }
    }
  },
  methods: {
    getItemKey(item, index) {
      if (typeof this.itemKey === 'function') return this.itemKey(item, index)
      if (this.itemKey && item && item[this.itemKey] !== undefined) return item[this.itemKey]
      return index
    },
    getField(item, field) {
      if (!item || !field) return ''
      const val = item[field]
      if (val === null || val === undefined) return ''
      return String(val)
    },
    isDisabled(item) {
      if (!this.disabledKey) return false
      return Boolean(item && item[this.disabledKey] === false)
    },
    onItemClick(item, index) {
      this.$emit('item-click', item, index)
    }
  }
}
</script>

<style scoped>
.mc-card-grid {
  width: 100%;
}
.mc-card-grid__list {
  display: grid;
}
.mc-card-grid__item {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  transition: box-shadow .2s ease;
  border: 1px solid #f0f1f6;
  cursor: pointer;
}
.mc-card-grid__item:hover {
  box-shadow: 0 6px 16px rgba(39, 131, 244, .12);
}
.mc-card-grid__item.is-disabled {
  opacity: .6;
  cursor: not-allowed;
}
.mc-card-grid__title {
  font-size: 16px;
  color: #262a33;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 8px;
}
.mc-card-grid__desc {
  color: #6b7280;
  font-size: 14px;
  line-height: 22px;
  max-height: 66px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.mc-card-grid__empty {
  background: #fff;
  text-align: center;
  padding: 120px 0;
  color: #909399;
  border-radius: 12px;
}
.mc-card-grid__empty-text {
  font-size: 14px;
}
</style>

