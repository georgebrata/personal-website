<template>
  <div
    ref="scroller"
    class="vue-horizontal"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="endDrag"
    @pointercancel="endDrag"
  >
    <slot />
  </div>
</template>

<script>
export default {
  name: "VueHorizontal",
  props: {
    displacement: {
      type: Number,
      default: 0.5,
    },
    buttonBetween: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dragging: false,
      startX: 0,
      startScroll: 0,
    };
  },
  methods: {
    /**
     * Starts a drag scroll from the current pointer position.
     * @param {PointerEvent} event
     */
    onPointerDown(event) {
      if (event.button !== undefined && event.button !== 0) {
        return;
      }

      const scroller = this.$refs.scroller;
      this.dragging = true;
      this.startX = event.clientX;
      this.startScroll = scroller.scrollLeft;
      scroller.setPointerCapture?.(event.pointerId);
    },
    /**
     * Moves the scroller by the pointer delta scaled by `displacement`.
     * @param {PointerEvent} event
     */
    onPointerMove(event) {
      if (!this.dragging) {
        return;
      }

      const delta = (event.clientX - this.startX) * this.displacement;
      this.$refs.scroller.scrollLeft = this.startScroll - delta;
    },
    endDrag() {
      this.dragging = false;
    },
    /**
     * Scrolls a child into view. Kept for the previous carousel API.
     * @param {number} index
     */
    scrollToIndex(index) {
      const child = this.$refs.scroller?.children?.[index];
      child?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    },
  },
};
</script>

<style scoped>
.vue-horizontal {
  display: flex;
  overflow-x: auto;
  cursor: grab;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
}

.vue-horizontal:active {
  cursor: grabbing;
}

.vue-horizontal > :deep(*) {
  flex: 0 0 auto;
}
</style>
