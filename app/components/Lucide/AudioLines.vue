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


const lineVariants = {
  line6: {
    normal: { d: 'M6 6v11' },
    animate: {
      d: ['M6 6v11', 'M6 10v3', 'M6 6v11'],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  },
  line10: {
    normal: { d: 'M10 3v18' },
    animate: {
      d: ['M10 3v18', 'M10 9v5', 'M10 3v18'],
      transition: {
        duration: 1,
        repeat: Infinity,
      },
    },
  },
  line14: {
    normal: { d: 'M14 8v7' },
    animate: {
      d: ['M14 8v7', 'M14 6v11', 'M14 8v7'],
      transition: {
        duration: 0.8,
        repeat: Infinity,
      },
    },
  },
  line18: {
    normal: { d: 'M18 5v13' },
    animate: {
      d: ['M18 5v13', 'M18 7v9', 'M18 5v13'],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  },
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
      <path d="M2 10v3" />
      <motion.path
        d="M6 6v11"
        :animate="currentState"
        :variants="lineVariants.line6"
      />
      <motion.path
        d="M10 3v18"
        :animate="currentState"
        :variants="lineVariants.line10"
      />
      <motion.path
        d="M14 8v7"
        :animate="currentState"
        :variants="lineVariants.line14"
      />
      <motion.path
        d="M18 5v13"
        :animate="currentState"
        :variants="lineVariants.line18"
      />
      <path d="M22 10v3" />
    </svg>
  </div>
</template>
