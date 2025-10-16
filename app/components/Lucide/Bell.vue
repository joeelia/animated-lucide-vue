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


const svgVariants = {
  normal: { rotate: 0 },
  animate: { rotate: [0, -10, 10, -10, 0] }
}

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
    <motion.svg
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
      :variants="svgVariants"
      :animate="currentState"
      :transition="{
        duration: 0.5,
        ease: 'easeInOut'
      }"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </motion.svg>
  </div>
</template>
