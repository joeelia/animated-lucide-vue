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


const lidVariants = {
  normal: { y: 0 },
  animate: { y: -1.1, rotate: 4 },
};

const springTransition = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
};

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
      <motion.g
        :variants="lidVariants"
        :animate="currentState"
        :transition="springTransition"
      >
        <path d="M3 6h18" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </motion.g>
      <motion.path
        d="M19 8v12c0 1-1 2-2 2H7c-1 0-2-1-2-2V8"
        :variants="{
          normal: { d: 'M19 8v12c0 1-1 2-2 2H7c-1 0-2-1-2-2V8' },
          animate: { d: 'M19 9v12c0 1-1 2-2 2H7c-1 0-2-1-2-2V9' },
        }"
        :animate="currentState"
        :transition="springTransition"
      />
      <motion.line
        x1="10"
        x2="10"
        y1="11"
        y2="17"
        :variants="{
          normal: { y1: 11, y2: 17 },
          animate: { y1: 11.5, y2: 17.5 },
        }"
        :animate="currentState"
        :transition="springTransition"
      />
      <motion.line
        x1="14"
        x2="14"
        y1="11"
        y2="17"
        :variants="{
          normal: { y1: 11, y2: 17 },
          animate: { y1: 11.5, y2: 17.5 },
        }"
        :animate="currentState"
        :transition="springTransition"
      />
    </svg>
  </div>
</template>
