<template>
  <div class="mb-12">
    <div class="flex items-center mb-6">
      <h2 :id="slug" class="text-2xl font-bold text-gray-900 dark:text-gray-100 scroll-mt-24 group flex items-center">
        {{ title }}
        <a :href="`#${slug}`" class="ml-2 opacity-0 group-hover:opacity-100 text-primary-500 transition-opacity"
          aria-label="Permalink">#</a>
      </h2>
    </div>

    <div v-if="$slots.description" class="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
      <slot name="description"></slot>
    </div>

    <div class="prose prose-blue max-w-none dark:prose-invert">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  id: {
    type: String,
    default: ''
  }
})

const slug = computed(() => {
  return props.id || props.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
})
</script>