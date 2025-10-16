<script setup lang="ts">
import { motion } from 'motion-v';
import { useIconAnimation } from './useIconAnimation';

interface Props {
  size?: number;
  class?: string;
  controlled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 28,
  class: '',
  controlled: false
});

const emit = defineEmits<{
  startAnimation: [];
  stopAnimation: [];
}>();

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


const pathVariants = {
  normal: {
    pathLength: 1,
    opacity: 1,
    pathOffset: 0,
  },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
    pathOffset: [1, 0],
  },
};

const pathTransition = {
  duration: 0.7,
  delay: 0.5,
  opacity: { delay: 0.5 },
};

const circleVariants = {
  normal: {
    pathLength: 1,
    opacity: 1,
  },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
  },
};

const circleTransition = {
  duration: 0.3,
  delay: 0.1,
  opacity: { delay: 0.15 },
};

// Expose methods for external control
defineExpose({
  startAnimation,
  stopAnimation,
});
</script>

<template>
  <div
    :class="[
      'lucide-icon-wrapper cursor-pointer select-none p-2 hover:bg-accent rounded-md transition-colors duration-200 flex items-center justify-center',
      props.class,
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
        d="M21.54 15H17a2 2 0 0 0-2 2v4.54"
        :animate="currentState"
        :variants="pathVariants"
        :transition="pathTransition"
      />
      <motion.path
        d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"
        :animate="currentState"
        :variants="pathVariants"
        :transition="pathTransition"
      />
      <motion.path
        d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"
        :animate="currentState"
        :variants="pathVariants"
        :transition="pathTransition"
      />
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        :animate="currentState"
        :variants="circleVariants"
        :transition="circleTransition"
      />
    </svg>
  </div>
</template>
