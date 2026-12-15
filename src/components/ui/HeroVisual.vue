<template>
  <div ref="container" aria-hidden="true" class="hero-visual" />
</template>

<script lang="ts" setup>
  import * as THREE from 'three'
  import { onBeforeUnmount, onMounted, ref } from 'vue'

  const container = ref<HTMLDivElement>()

  // Anything created in onMounted that holds a GPU resource is collected
  // here so onBeforeUnmount can dispose it. WebGL contexts and GPU buffers
  // are not garbage-collected by Vue tearing down the component — skipping
  // this step leaks memory every time the component mounts/unmounts.
  const disposables: { dispose: () => void }[] = []
  let renderer: THREE.WebGLRenderer | undefined
  let animationFrameId = 0
  let handleResize: (() => void) | undefined
  let visibilityObserver: IntersectionObserver | undefined

  onMounted(() => {
    const el = container.value
    if (!el) return

    const width = el.clientWidth
    const height = el.clientHeight

    const isPhone = window.matchMedia('(max-width: 599px)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    // Closer on phones, where the shape gets a strip between text and wordmark.
    camera.position.z = isPhone ? 3 : 5

    // Phones get a lighter renderer: no antialiasing and a lower pixel-ratio
    // cap. The wireframe is small and soft, so the difference isn't visible,
    // but it roughly halves the GPU work on high-density screens.
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isPhone })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isPhone ? 1.5 : 2))
    el.append(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    // Warm accent matching the dark theme's `primary` (#f4b27c). Hardcoded
    // because Three.js materials need a plain color value, not a live CSS
    // variable; the warm tone reads well on both the dark and light hero.
    const wireMaterial = new THREE.MeshPhongMaterial({
      color: 0xf4_b2_7c,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0xff_e4_cc,
      emissive: 0xf4_b2_7c,
      emissiveIntensity: 0.6,
    })
    disposables.push(wireMaterial, coreMaterial)

    const shellGeometry = new THREE.IcosahedronGeometry(1.5, 2)
    const coreGeometry = new THREE.IcosahedronGeometry(0.5, 1)
    const nodeGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1)
    disposables.push(shellGeometry, coreGeometry, nodeGeometry)

    group.add(new THREE.Mesh(shellGeometry, wireMaterial))
    group.add(new THREE.Mesh(coreGeometry, coreMaterial))

    for (let i = 0; i < 20; i++) {
      const node = new THREE.Mesh(nodeGeometry, coreMaterial)
      const angle = Math.random() * Math.PI * 2
      const radius = 2 + Math.random()
      node.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 3, Math.sin(angle) * radius)
      group.add(node)
    }

    const light = new THREE.PointLight(0xff_ff_ff, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0x40_40_40))

    // Visitors who've asked their OS for reduced motion get a single still
    // frame instead of a continuous rotation — the Stitch export always
    // animated, which is a real accessibility gap for vestibular disorders.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function renderFrame () {
      group.rotation.y += 0.005
      group.rotation.x += 0.002
      renderer!.render(scene, camera)
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera)
    } else {
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate)
        renderFrame()
      }

      // Only spin while the hero is on screen: no point burning battery on a
      // shape nobody can see once the visitor has scrolled down.
      visibilityObserver = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(animationFrameId)
        if (entry?.isIntersecting) {
          animate()
        }
      })
      visibilityObserver.observe(el)
    }

    handleResize = () => {
      if (!renderer) return
      const w = el.clientWidth
      const h = el.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)
  })

  onBeforeUnmount(() => {
    if (handleResize) window.removeEventListener('resize', handleResize)
    visibilityObserver?.disconnect()
    cancelAnimationFrame(animationFrameId)
    for (const item of disposables) item.dispose()
    renderer?.dispose()
    renderer?.domElement.remove()
  })
</script>

<style scoped>
.hero-visual {
  /* Right half of the section, not full-bleed: the sphere renders centered
     within its own container, and the hero text is left-aligned — a
     full-width backdrop put the sphere directly behind the paragraph text. */
  position: absolute;
  inset: 0;
  left: 45%;
  z-index: -1;
  opacity: 0.7;
  pointer-events: none;
}

/* Phones: instead of sitting behind the copy, the shape becomes its own
   block that fills whatever space is left between the text and the
   wordmark (it's ordered after the copy in HeroSection), and runs a little
   under the wordmark. Oversized on purpose and cropped by the screen edges. */
@media (max-width: 599px) {
  .hero-visual {
    position: relative;
    inset: auto;
    order: 1;
    flex: 1 1 auto;
    min-height: 260px;
    margin-bottom: -56px;
    opacity: 0.85;
  }
}
</style>
