import { ref, nextTick } from 'vue'

export function useCanRotation() {
  const isRotating = ref(false)
  const totalGroups = 3

  async function rotateCan(groupNum, callback) {
    if (isRotating.value) return
    
    isRotating.value = true
    
    await nextTick()
    
    // 觸發旋轉動畫
    const group = document.querySelector(`[data-group="${groupNum}"]`)
    const sodaCan = group?.querySelector('.sodaCan')
    
    if (sodaCan) {
      sodaCan.classList.add('rotating')
      
      // 動畫時間結束後切換下一組
      setTimeout(() => {
        sodaCan.classList.remove('rotating')
        group?.classList.remove('active')
        
        const nextNum = groupNum % totalGroups + 1
        const nextGroup = document.querySelector(`[data-group="${nextNum}"]`)
        if (nextGroup) {
          nextGroup.classList.add('active')
        }
        
        isRotating.value = false
        
        if (callback) callback(nextNum)
      }, 2000) // 與 CSS transition: 2s 對應
    } else {
      isRotating.value = false
    }
  }

  return {
    isRotating,
    rotateCan
  }
}

