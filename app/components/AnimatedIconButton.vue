<script setup lang="ts">
interface Props {
  class?: string;
}

interface IconExpose {
  startAnimation: () => void;
  stopAnimation: () => void;
}

const props = defineProps<Props>();

const iconRef = ref<IconExpose | null>(null);

const startAnimation = () => {
  iconRef.value?.startAnimation();
};

const stopAnimation = () => {
  iconRef.value?.stopAnimation();
};

const handlePointerEnter = () => {
  startAnimation();
};

const handlePointerLeave = () => {
  stopAnimation();
};

const handlePointerDown = () => {
  startAnimation();
};

const handlePointerUp = () => {
  stopAnimation();
};

const handlePointerCancel = () => {
  stopAnimation();
};

const handleFocusIn = () => {
  startAnimation();
};

const handleFocusOut = () => {
  stopAnimation();
};

// Expose the ref so parent can access it if needed
defineExpose({
  iconRef,
});
</script>

<template>
  <button
    :class="[
      'h-full w-full aspect-square bg-neutral-50 hover:bg-neutral-100 dark:bg-white/10 dark:hover:bg-white/20 rounded-xl cursor-pointer',
      props.class,
    ]"
    type="button"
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
    <slot :ref="(el) => (iconRef.value = el)" :controlled="true" />
  </button>
</template>
