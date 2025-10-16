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


const handTransition = {
  duration: 0.6,
  ease: [0.4, 0, 0.2, 1]
}

const handVariants = {
  normal: {
    rotate: 0,
    originX: '50%',
    originY: '50%'
  },
  animate: {
    rotate: 360
  }
}

const minuteHandTransition = {
  duration: 0.5,
  ease: 'easeInOut'
}

const minuteHandVariants = {
  normal: {
    rotate: 0,
    originX: '50%',
    originY: '50%'
  },
  animate: {
    rotate: 45
  }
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
      <circle cx="12" cy="12" r="10" />
      <motion.line
        x1="12"
        y1="12"
        x2="12"
        y2="6"
        :variants="handVariants"
        :animate="currentState"
        :initial="'normal'"
        :transition="handTransition"
      />
      <motion.line
        x1="12"
        y1="12"
        x2="16"
        y2="12"
        :variants="minuteHandVariants"
        :animate="currentState"
        :initial="'normal'"
        :transition="minuteHandTransition"
      />
    </svg>
  </div>
</template>
