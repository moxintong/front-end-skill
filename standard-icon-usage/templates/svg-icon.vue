<template>
  <svg class="svg-icon" :style="styleObj" aria-hidden="true">
    <use :xlink:href="iconHref"></use>
  </svg>
  </template>

<script>
export default {
  name: 'SvgIcon',
  props: {
    iconClass: {
      type: String,
      required: true
    },
    size: {
      type: [Number, String],
      default: 20
    },
    color: {
      type: String,
      default: ''
    }
  },
  computed: {
    iconHref() {
      return '#icon-' + this.iconClass
    },
    styleObj() {
      const s = {}
      s.width = typeof this.size === 'number' ? this.size + 'px' : String(this.size)
      s.height = s.width
      if (this.color) s.color = this.color
      return s
    }
  }
}
</script>

<style scoped>
.svg-icon {
  width: 1em;
  height: 1em;
  fill: currentColor;
}
</style>

