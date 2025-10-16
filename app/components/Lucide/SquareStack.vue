<script setup lang="ts">
import { motion } from 'motion-v'
import { useIconAnimation } from './useIconAnimation'

interface Props {
  size?: number
  class?: string
  controlled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 28,
  class: '',
  controlled: false
})

const emit = defineEmits<{
  startAnimation: []
  stopAnimation: []
}>()

const {
  currentState,
  strokeWidth,
  startAnimation,
  stopAnimation,
  handlePointerEnter,
  handlePointerLeave,
  handlePointerDown,
  handlePointerUp,
  handlePointerCancel,
  handleFocusIn,
  handleFocusOut
} = useIconAnimation(props, emit)


const rectVariants = {
  normal: { scale: 1 },
  animate: {
    scale: [1, 0.8, 1],
    transition: { duration: 0.4 },
  }
}

const pathVariants = {
  normal: { scale: 1 },
  animate: {
    scale: [1, 0.9, 1]
  }
}

// Expose methods for external control
defineExpose({
  startAnimation,
  stopAnimation
})
</script>

<template>
  <div
    :class="[
      'lucide-icon-wrapper cursor-pointer select-none p-2 hover:bg-accent rounded-md transition-colors duration-200 flex items-center justify-center',
      props.class
    ]"
    @mouseenter="handlePointerEnter"
    @mouseleave="handlePointerLeave"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
    @pointerleave="handlePointerLeave"
    @pointercancel="handlePointerCancel"
    @touchstart.passive="handlePointerDown"
    @touchend.passive="handlePointerUp"
    @touchcancel.passive="handlePointerCancel"
    @focusin="handleFocusIn"
    @focusout="handleFocusOut"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide-icon"
    >
      <motion.path
        d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"
        :variants="pathVariants"
        :animate="currentState"
        :transition="{
          delay: 0.3,
          duration: 0.4
        }"
      />
      <motion.path
        d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"
        :variants="pathVariants"
        :animate="currentState"
        :transition="{
          delay: 0.2,
          duration: 0.2
        }"
      />
      <motion.rect
        width="8"
        height="8"
        x="14"
        y="14"
        rx="2"
        :variants="rectVariants"
        :animate="currentState"
      />
    </svg>
  </div>
</template>
