<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  AmbientLight,
  Color,
  DirectionalLight,
  Fog,
  GridHelper,
  Group,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import appleModelUrl from '../assets/AppleColored.glb?url'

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
  orbitSpeed: 0.025, // Clockwise radians per second, viewed from above (+Y, -Z up).
  cameraTransitionMs: 650,
}

// Edit these to frame the model differently on each slide.
// position = camera location; target = point the camera looks at (both [x, y, z]).
// Each position sets the arrival angle, orbit radius, and height; orbiting resumes on arrival.
// Zoom values above 1 tighten the framing.
const cameraPresets = {
  home: { position: [10, 8, 18], target: [0, -2, 0], zoom: 1.65 },
  portfolio: { position: [6, 10, 20], target: [0, -2, -2], zoom: 1.2 },
  about: { position: [-7, 8, 19], target: [0, -1, 0], zoom: 1.95 },
  contact: { position: [3, 6, 17], target: [0, -2, -3], zoom: 1.4 },
}

let renderer
let scene
let camera
let content
let grid
let resizeObserver
let motionPreference
let stackedTablet
let frameId = null
let previousTime = null
let elapsed = 0
let cameraTransition = null
// Keep the angle unwrapped so crossing 0/2π never reverses the orbit.
const orbit = { angle: 0, radius: 1, height: 0 }
const fullTurn = Math.PI * 2
const lookAt = new Vector3()
const drifting = animationSettings.driftAmplitude !== 0 && animationSettings.driftSpeed !== 0
const orbiting = animationSettings.orbitSpeed > 0

function applyOrbit() {
  camera.position.set(
    lookAt.x + Math.cos(orbit.angle) * orbit.radius,
    lookAt.y + orbit.height,
    lookAt.z + Math.sin(orbit.angle) * orbit.radius,
  )
  camera.lookAt(lookAt)
}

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

  // Animate the grid independently of the model.
  grid.position.y = Math.sin(elapsed * animationSettings.driftSpeed) * animationSettings.driftAmplitude

  if (cameraTransition) {
    cameraTransition.elapsed += delta * 1000
    const progress = Math.min(cameraTransition.elapsed / animationSettings.cameraTransitionMs, 1)
    const eased = progress * progress * (3 - 2 * progress)
    orbit.angle = cameraTransition.fromAngle + (cameraTransition.toAngle - cameraTransition.fromAngle) * eased
    orbit.radius = cameraTransition.fromRadius + (cameraTransition.toRadius - cameraTransition.fromRadius) * eased
    orbit.height = cameraTransition.fromHeight + (cameraTransition.toHeight - cameraTransition.fromHeight) * eased
    camera.zoom = cameraTransition.fromZoom + (cameraTransition.toZoom - cameraTransition.fromZoom) * eased
    camera.updateProjectionMatrix()
    lookAt.lerpVectors(cameraTransition.fromTarget, cameraTransition.toTarget, eased)
    if (progress === 1) cameraTransition = null
  } else {
    orbit.angle += Math.max(0, animationSettings.orbitSpeed) * delta
  }
  applyOrbit()

  render()
  if (drifting || orbiting || cameraTransition) startLoop()
  else previousTime = null
}

function startLoop() {
  if (!renderer || document.hidden || motionPreference.matches || frameId !== null) return
  if (drifting || orbiting || cameraTransition) frameId = requestAnimationFrame(animate)
}

function setCamera(immediate = false) {
  if (!camera) return
  const preset = cameraPresets[props.activeSection] ?? cameraPresets.home
  updateCameraProjection()
  const target = new Vector3(...preset.target)
  const offset = new Vector3(...preset.position).sub(target)
  const angle = Math.atan2(offset.z, offset.x)
  const radius = Math.hypot(offset.x, offset.z)

  if (immediate || motionPreference.matches || animationSettings.cameraTransitionMs <= 0) {
    cameraTransition = null
    orbit.angle = angle
    orbit.radius = radius
    orbit.height = offset.y
    lookAt.copy(target)
    camera.zoom = preset.zoom
    camera.updateProjectionMatrix()
    applyOrbit()
    render()
  } else {
    cameraTransition = {
      elapsed: 0,
      fromAngle: orbit.angle,
      // Always advance clockwise, taking the long arc when necessary.
      toAngle: orbit.angle + ((angle - orbit.angle) % fullTurn + fullTurn) % fullTurn,
      fromRadius: orbit.radius,
      toRadius: radius,
      fromHeight: orbit.height,
      toHeight: offset.y,
      fromZoom: camera.zoom,
      toZoom: preset.zoom,
      fromTarget: lookAt.clone(),
      toTarget: target,
    }
    startLoop()
  }
}

function updateCameraProjection() {
  camera.fov = props.activeSection === 'home' && stackedTablet.matches
    ? 58
    : sceneSettings.fieldOfView
  camera.updateProjectionMatrix()
}

function resize() {
  if (!renderer) return
  const { width, height } = container.value.getBoundingClientRect()
  if (!width || !height) return
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  camera.aspect = width / height
  updateCameraProjection()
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

function disposeObjects(root) {
  root?.traverse((object) => {
    object.geometry?.dispose()
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    materials.forEach((material) => material?.dispose())
  })
}

function disposeScene() {
  stopLoop()
  resizeObserver?.disconnect()
  motionPreference?.removeEventListener('change', onMotionChange)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  disposeObjects(scene)
  renderer?.dispose()
  renderer?.domElement.remove()
  renderer = null
}

watch(() => props.activeSection, () => setCamera())

onMounted(() => {
  try {
    renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' })
    renderer.domElement.className = 'block h-full w-full'
    renderer.domElement.setAttribute('aria-hidden', 'true')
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

    const keyLight = new DirectionalLight(0xffffff, 2)
    keyLight.position.set(5, 8, 10)
    scene.add(new AmbientLight(0xffffff, 1.2), keyLight)

    new GLTFLoader().load(
      appleModelUrl,
      ({ scene: model }) => {
        if (!renderer) {
          disposeObjects(model)
          return
        }

        model.rotateY(Math.PI)
        content.add(model)
        render()
      },
      undefined,
      (error) => console.warn('Apple background model could not load:', error),
    )

    motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    stackedTablet = window.matchMedia(
      '(min-width: 48rem) and (orientation: portrait), (48rem <= width < 64rem)',
    )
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
    :class="activeSection === 'home' ? 'sidebar:left-[60%]' : 'sidebar:left-[calc(210px+var(--portfolio-rail-width))]'"
    class="pointer-events-none fixed top-[var(--mobile-header-height,6.5rem)] right-0 bottom-0 left-0 z-0 overflow-hidden bg-[#12130f] transition-[left] duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] sidebar:top-0"
  >
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out motion-reduce:transition-none"
      leave-active-class="transition-opacity duration-300 ease-in motion-reduce:transition-none"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <span
        v-if="activeSection === 'home'"
        class="absolute top-2 right-2 z-10 max-w-[calc(100%-1rem)] border border-white/15 bg-[#12130f] px-2 py-1 text-right font-jura text-xs leading-tight text-[#b8baaf]"
      >
        Background model lovingly crafted by me in Blender, powered by Three.js
      </span>
    </Transition>
  </div>
</template>
