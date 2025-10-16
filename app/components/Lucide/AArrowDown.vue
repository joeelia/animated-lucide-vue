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

const letterVariants = {
  normal: { opacity: 1, scale: 1 },
  animate: {
    opacity: [0, 1],
    scale: [0.8, 1],
    transition: { duration: 0.3 },
  }
}

const arrowVariants = {
  normal: { opacity: 1, y: 0 },
  animate: {
    opacity: [0, 1],
    y: [-10, 0],
    transition: { duration: 0.3, delay: 0.2 },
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
      <!-- Letter A -->
      <motion.path
        d="M3.5 13h6"
        :animate="currentState"
        :variants="letterVariants"
      />
      <motion.path
        d="m2 16 4.5-9 4.5 9"
        :animate="currentState"
        :variants="letterVariants"
      />
      <!-- Arrow -->
      <motion.path
        d="M18 7v9"
        :animate="currentState"
        :variants="arrowVariants"
      />
      <motion.path
        d="m14 12 4 4 4-4"
        :animate="currentState"
        :variants="arrowVariants"
      />
    </svg>
  </div>
</template>
