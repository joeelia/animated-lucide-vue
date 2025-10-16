import { computed, ref, toRef } from 'vue'

type IconEmit = (event: 'startAnimation' | 'stopAnimation') => void

interface IconProps {
  size: number
  controlled: boolean
}

const BASE_VIEWBOX_SIZE = 24
const BASE_STROKE_WIDTH = 2

export function useIconAnimation(props: IconProps, emit: IconEmit) {
  const controlled = toRef(props, 'controlled')
  const size = toRef(props, 'size')

  const currentState = ref<'normal' | 'animate'>('normal')

  const strokeWidth = computed(() => {
    const sizeValue = size.value || BASE_VIEWBOX_SIZE

    if (!sizeValue) {
      return BASE_STROKE_WIDTH
    }

    const width = (BASE_STROKE_WIDTH * BASE_VIEWBOX_SIZE) / sizeValue

    return Number(width.toFixed(3))
  })

  const startAnimation = () => {
    currentState.value = 'animate'
  }

  const stopAnimation = () => {
    currentState.value = 'normal'
  }

  const triggerStart = () => {
    if (controlled.value) {
      emit('startAnimation')
      return
    }

    startAnimation()
  }

  const triggerStop = () => {
    if (controlled.value) {
      emit('stopAnimation')
      return
    }

    stopAnimation()
  }

  const handlePointerEnter = () => {
    triggerStart()
  }

  const handlePointerLeave = () => {
    triggerStop()
  }

  const handlePointerDown = () => {
    triggerStart()
  }

  const handlePointerUp = () => {
    triggerStop()
  }

  const handlePointerCancel = () => {
    triggerStop()
  }

  const handleFocusIn = () => {
    triggerStart()
  }

  const handleFocusOut = () => {
    triggerStop()
  }

  return {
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
    handleFocusOut,
  }
}
