import { ref, onMounted, onUnmounted } from 'vue'

export function useCircleRotation(containerId) {
  const rotation = ref(0)
  const targetRotation = ref(0)
  const isAnimating = ref(false)
  const backgroundColor = ref('#2BAD2F') // 預設綠色

  // 更新圓形背景旋轉
  function updateRotation() {
    const circleBackground = document.getElementById('circle-background')
    if (circleBackground) {
      circleBackground.style.transform = `translate(-50%, 50%) rotate(${rotation.value}deg)`
    }

    // 角度正規化到 0~360
    const normalizedRotation = ((rotation.value % 360) + 360) % 360

    // 根據角度判斷顯示哪個卡片並更新背景色
    if (normalizedRotation >= 300 || normalizedRotation < 60) {
      // 卡片 1 - 檸檬
      backgroundColor.value = '#2BAD2F' // 綠色
    } else if (normalizedRotation >= 60 && normalizedRotation < 180) {
      // 卡片 2 - 葡萄
      backgroundColor.value = '#DDA2F2' // 紫色
    } else {
      // 卡片 3 - 草莓
      backgroundColor.value = '#FE3489' // 粉紅色
    }

    // 更新容器背景色
    const container = document.getElementById(containerId)
    if (container) {
      container.style.backgroundColor = backgroundColor.value
    }
  }

  // 平滑動畫函數
  function animate() {
    if (Math.abs(targetRotation.value - rotation.value) > 0.1) {
      rotation.value += (targetRotation.value - rotation.value) * 0.1
      updateRotation()
      requestAnimationFrame(animate)
    } else {
      rotation.value = targetRotation.value
      updateRotation()
      isAnimating.value = false
    }
  }

  // 處理滾輪事件
  function handleWheel(e) {
    e.preventDefault()
    const delta = e.deltaY * 0.05
    targetRotation.value -= delta // 滾輪向下時順時針轉動

    if (!isAnimating.value) {
      isAnimating.value = true
      requestAnimationFrame(animate)
    }
  }

  // 處理觸控事件（僅手機螢幕）
  let touchStartY = 0

  function handleTouchStart(e) {
    if (window.innerWidth <= 768) {
      touchStartY = e.touches[0].clientY
    }
  }

  function handleTouchMove(e) {
    if (window.innerWidth <= 768) {
      const touchEndY = e.touches[0].clientY
      const deltaY = touchEndY - touchStartY
      const scrollDelta = deltaY * 0.2 // 靈敏度
      targetRotation.value -= scrollDelta // 往下滑時順時針轉動

      if (!isAnimating.value) {
        isAnimating.value = true
        requestAnimationFrame(animate)
      }

      touchStartY = touchEndY
      e.preventDefault()
    }
  }

  onMounted(() => {
    const container = document.getElementById(containerId)
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false })
      
      if (window.innerWidth <= 768) {
        container.addEventListener('touchstart', handleTouchStart, { passive: true })
        container.addEventListener('touchmove', handleTouchMove, { passive: false })
      }
      
      // 初始化
      updateRotation()
    }
  })

  onUnmounted(() => {
    const container = document.getElementById(containerId)
    if (container) {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
    }
  })

  return {
    rotation,
    backgroundColor
  }
}

