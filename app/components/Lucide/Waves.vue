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
        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        :initial="{ pathLength: 1 }"
        :variants="{
          normal: { pathLength: 1 },
          animate: {
            pathLength: [0, 1],
            transition: { duration: 0.4, ease: 'linear' }
          }
        }"
        :animate="currentState"
      />
      <motion.path
        d="M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        :initial="{ pathLength: 1 }"
        :variants="{
          normal: { pathLength: 1 },
          animate: {
            pathLength: [0, 1],
            transition: { duration: 0.4, ease: 'linear' }
          }
        }"
        :animate="currentState"
      />
      <motion.path
        d="M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
        :initial="{ pathLength: 1 }"
        :variants="{
          normal: { pathLength: 1 },
          animate: {
            pathLength: [0, 1],
            transition: { duration: 0.4, ease: 'linear' }
          }
        }"
        :animate="currentState"
      />
    </svg>
  </div>
</template>
