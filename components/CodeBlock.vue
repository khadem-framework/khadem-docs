<template>
  <div
    class="relative group my-6 rounded-xl overflow-hidden shadow-lg border border-gray-700/50 dark:border-gray-700/50 bg-[#1e1e1e]">
    <!-- Header/Title Bar -->
    <div class="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-gray-700/50">
      <div class="flex items-center space-x-2">
        <!-- Window Controls (Decoration) -->
        <div class="flex space-x-1.5 mr-4">
          <div class="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
          <div class="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
          <div class="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
        </div>

        <span v-if="filename" class="text-xs font-medium text-gray-400 font-mono">{{ filename }}</span>
      </div>

      <div class="flex items-center space-x-3">
        <span class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{ language }}</span>

        <button @click="copyCode"
          class="flex items-center justify-center p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
          :class="{ 'text-green-400': copied }" :aria-label="copied ? 'Copied' : 'Copy code'">
          <svg v-if="copied" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Code Content -->
    <div class="relative overflow-x-auto">
      <pre class="!my-0 !bg-[#1e1e1e] !p-4 custom-scrollbar text-[13px] leading-6 font-mono"
        :class="`language-${language}`"><code ref="codeRef" :class="`language-${language}`" v-html="highlightedCode"></code></pre>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Prism from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css' // Import a dark theme
import 'prismjs/components/prism-dart'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-sql'

const props = defineProps({
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    default: 'text'
  },
  filename: {
    type: String,
    default: ''
  }
})

const copied = ref(false)
const codeRef = ref(null)

const highlightedCode = computed(() => {
  const lang = props.language.toLowerCase()
  const grammar = Prism.languages[lang] || Prism.languages.plaintext
  return Prism.highlight(props.code.trim(), grammar, lang)
})

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.code.trim())
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
  background-color: #1e1e1e;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #4b5563;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-corner {
  background-color: #1e1e1e;
}

/* Override Prism default margins if necessary */
pre[class*="language-"] {
  margin: 0;
  border-radius: 0;
}
</style>