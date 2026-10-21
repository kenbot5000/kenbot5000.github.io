<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  Color,
  Fog,
  GridHelper,
  Group,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'

const props = defineProps({ activeSection: { type: String, default: 'home' } })
const container = ref(null)

// Scene settings: distances are world units; rotations are radians.
const sceneSettings = {
  background: '#12130f',
  fogNear: 12,
  fogFar: 65,
  fieldOfView: 50,
  position: [0, -3, 0],
  rotation: [0, 0, 0],
}
const gridSettings = {
  size: 160,
  divisions: 100,
  color: '#64685b',
  centerColor: '#7b826a',
  opacity: 0.22,
}
const animationSettings = {
  driftAmplitude: 0.15,
  driftSpeed: 0.3, // Radians per second; set to 0 to stop drifting.
  cameraTransitionMs: 650,
}

// Edit these to frame your future model differently on each slide.
// position = camera location; target = point the camera looks at (both [x, y, z]).
const cameraPresets = {
  home: { position: [10, 8, 18], target: [0, -2, 0] },
  portfolio: { position: [6, 10, 20], target: [0, -2, -2] },
  about: { position: [-7, 8, 19], target: [0, -1, 0] },
  contact: { position: [3, 6, 17], target: [0, -2, -3] },
}

let renderer
let scene
let camera
let content
let grid
let resizeObserver
let motionPreference
let frameId = null
let previousTime = null
let elapsed = 0
let cameraTransition = null
const lookAt = new Vector3()
const drifting = animationSettings.driftAmplitude !== 0 && animationSettings.driftSpeed !== 0

function stopLoop() {
  if (frameId !== null) cancelAnimationFrame(frameId)
  frameId = null
  previousTime = null
}

function render() {
  if (renderer && !document.hidden) renderer.render(scene, camera)
}

function animate(time) {
  frameId = null
  const delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.1)
  previousTime = time
  elapsed += delta

  // Animate only the placeholder grid; future models keep their configured transform.
  grid.position.y = Math.sin(elapsed * animationSettings.driftSpeed) * animationSettings.driftAmplitude

  if (cameraTransition) {
    cameraTransition.elapsed += delta * 1000
    const progress = Math.min(cameraTransition.elapsed / animationSettings.cameraTransitionMs, 1)
    const eased = progress * progress * (3 - 2 * progress)
    camera.position.lerpVectors(cameraTransition.fromPosition, cameraTransition.toPosition, eased)
    lookAt.lerpVectors(cameraTransition.fromTarget, cameraTransition.toTarget, eased)
    camera.lookAt(lookAt)
    if (progress === 1) cameraTransition = null
  }

  render()
  if (drifting || cameraTransition) startLoop()
  else previousTime = null
}

function startLoop() {
  if (!renderer || document.hidden || motionPreference.matches || frameId !== null) return
  if (drifting || cameraTransition) frameId = requestAnimationFrame(animate)
}

function setCamera(immediate = false) {
  if (!camera) return
  const preset = cameraPresets[props.activeSection] ?? cameraPresets.home
  const position = new Vector3(...preset.position)
  const target = new Vector3(...preset.target)

  if (immediate || motionPreference.matches || animationSettings.cameraTransitionMs <= 0) {
    cameraTransition = null
    camera.position.copy(position)
    lookAt.copy(target)
    camera.lookAt(lookAt)
    render()
  } else {
    cameraTransition = {
      elapsed: 0,
      fromPosition: camera.position.clone(),
      fromTarget: lookAt.clone(),
      toPosition: position,
      toTarget: target,
    }
    startLoop()
  }
}

function resize() {
  if (!renderer) return
  const { width, height } = container.value.getBoundingClientRect()
  if (!width || !height) return
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  render()
}

function onMotionChange() {
  stopLoop()
  if (motionPreference.matches) grid.position.y = 0
  setCamera(true)
  startLoop()
}

function onVisibilityChange() {
  stopLoop()
  if (!document.hidden) {
    resize()
    startLoop()
  }
}

function disposeScene() {
  stopLoop()
  resizeObserver?.disconnect()
  motionPreference?.removeEventListener('change', onMotionChange)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  // Dispose any textures introduced by a future model here as well.
  scene?.traverse((object) => {
    object.geometry?.dispose()
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    materials.forEach((material) => material?.dispose())
  })
  renderer?.dispose()
  renderer?.domElement.remove()
  renderer = null
}

watch(() => props.activeSection, () => setCamera())

onMounted(() => {
  try {
    renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' })
    renderer.domElement.className = 'block h-full w-full'
    container.value.appendChild(renderer.domElement)
    scene = new Scene()
    scene.background = new Color(sceneSettings.background)
    scene.fog = new Fog(sceneSettings.background, sceneSettings.fogNear, sceneSettings.fogFar)
    camera = new PerspectiveCamera(sceneSettings.fieldOfView, 1, 0.1, 200)

    content = new Group()
    content.position.fromArray(sceneSettings.position)
    content.rotation.set(...sceneSettings.rotation)
    scene.add(content)

    grid = new GridHelper(gridSettings.size, gridSettings.divisions, gridSettings.centerColor, gridSettings.color)
    grid.material.transparent = true
    grid.material.opacity = gridSettings.opacity
    content.add(grid)

    // Future model insertion point: load your model here, then content.add(model).
    // Remove content.add(grid) above to replace the placeholder. Add lights if needed.

    motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    setCamera(true)
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container.value)
    motionPreference.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    resize()
    startLoop()
  } catch (error) {
    // Keep the dark CSS background usable when WebGL is unavailable.
    disposeScene()
    console.warn('Three.js background unavailable:', error)
  }
})

onBeforeUnmount(disposeScene)
</script>

<template>
  <div
    ref="container"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#12130f]"
  />
</template>
