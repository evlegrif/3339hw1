<script setup>
defineProps({
  type: {
    type: String,
    default: 'error' // 'success' or 'error'
  },
  message: {
    type: String,
    default: ''
  }
});

defineEmits(['close']);
</script>

<template>
  <div v-if="message" :class="['alert', `alert-${type}`]" role="alert">
    <span>{{ message }}</span>
    <button type="button" class="alert-close" aria-label="Dismiss message" @click="$emit('close')">
      &times;
    </button>
  </div>
</template>

<style scoped>
.alert {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}
.alert-success {
  background-color: #e6f4ea;
  color: #137333;
  border: 1px solid #a8dab5;
}
.alert-error {
  background-color: #fce8e6;
  color: #c5221f;
  border: 1px solid #f6aea9;
}
.alert-close {
  background: none;
  border: none;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  color: inherit;
}
</style>