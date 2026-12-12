<template>
  <div class="nuxt-content-container warning">
    <slot />
  </div>
</template>

<style scoped>
.warning {
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  border-left: 0.25rem solid #e6a700;
  background-color: #fff8e1;
  border-radius: 0.25rem;
}

.warning :deep(p) {
  margin: 0;
}
</style>
