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


const plugVariants = {
  normal: {
    x: 0,
    y: 0
  },
  animate: {
    x: -3,
    y: 3
  }
}

const socketVariants = {
  normal: {
    x: 0,
    y: 0
  },
  animate: {
    x: 3,
    y: -3
  }
}

const pathVariants = {
  normal: (custom: { x: number; y: number }) => ({
    d: `M${custom.x} ${custom.y} l2.5 -2.5`
  }),
  animate: (custom: { x: number; y: number }) => ({
    d: `M${custom.x + 2.93} ${custom.y - 2.93} l0.10 -0.10`
  })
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
      <motion.path
        d="M19 5l3 -3"
        :variants="{
          normal: {
            d: 'M19 5l3 -3'
          },
          animate: {
            d: 'M17 7l5 -5'
          }
        }"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
      <motion.path
        d="m2 22 3-3"
        :variants="{
          normal: {
            d: 'm2 22 3-3'
          },
          animate: {
            d: 'm2 22 6-6'
          }
        }"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
      <motion.path
        d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"
        :variants="socketVariants"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
      <motion.path
        :variants="pathVariants"
        :custom="{ x: 7.5, y: 13.5 }"
        :initial="'normal'"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
      <motion.path
        :variants="pathVariants"
        :custom="{ x: 10.5, y: 16.5 }"
        :initial="'normal'"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
      <motion.path
        d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"
        :variants="plugVariants"
        :animate="currentState"
        :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
      />
    </svg>
  </div>
</template>
