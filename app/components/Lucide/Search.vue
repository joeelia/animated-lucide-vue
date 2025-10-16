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


// Define animation with three distinct points like in the React version
const searchVariants = {
  normal: { 
    x: 0, 
    y: 0,
    transition: {
      duration: 0.3,
      type: 'spring',
      stiffness: 400,
      damping: 25
    }
  },
  animate: { 
    x: [0, 0, -3, 0],
    y: [0, -4, 0, 0],
    transition: {
      duration: 1,
      bounce: 0.3
    }
  }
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
      style="overflow: visible"
    >
      <motion.circle 
        cx="11" 
        cy="11" 
        r="8"
        :variants="searchVariants"
        :animate="currentState" 
      />
      <motion.path 
        d="m21 21-4.3-4.3"
        :variants="searchVariants"
        :animate="currentState" 
      />
    </svg>
  </div>
</template> 