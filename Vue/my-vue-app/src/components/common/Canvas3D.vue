<template>
  <div ref="canvasContainer" class="canvas-3d"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'

const canvasContainer = ref(null)
let scene, camera, renderer, canModel

onMounted(() => {
  initThreeJS()
})

onUnmounted(() => {
  if (renderer) {
    renderer.dispose()
  }
})

function initThreeJS() {
  // 場景
  scene = new THREE.Scene()
  scene.background = null
  
  // 相機
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.set(0, 0, 15)

  // 渲染器
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  canvasContainer.value.appendChild(renderer.domElement)

  // 燈光
  const ambient = new THREE.AmbientLight(0xffffff, 1.0)
  scene.add(ambient)
  
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.5)
  dirLight.position.set(5, 10, 5)
  scene.add(dirLight)

  // 載入模型
  loadModel()

  // 動畫
  animate()
}

function loadModel() {
  const mtlLoader = new MTLLoader()
  mtlLoader.setPath('/Texture/')
  mtlLoader.load('Soda_Can.mtl', (materials) => {
    materials.preload()
    
    const objLoader = new OBJLoader()
    objLoader.setMaterials(materials)
    objLoader.setPath('/Texture/')
    objLoader.load('Soda_Can.obj', (object) => {
      const CAN_SCALE = 0.3
      object.scale.set(CAN_SCALE, CAN_SCALE, CAN_SCALE)
      object.position.set(-14, 0, 0)
      scene.add(object)
      canModel = object
      camera.lookAt(0, 0, 0)
    })
  })
}

function animate() {
  requestAnimationFrame(animate)
  
  if (canModel) {
    canModel.rotation.z += 0.005
    canModel.rotation.y += 0.01
  }
  
  renderer.render(scene, camera)
}
</script>

<style scoped>
.canvas-3d {
  position: fixed;
  inset: 0;
  z-index: 15;
  pointer-events: none;
}
</style>