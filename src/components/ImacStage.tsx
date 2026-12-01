import { useEffect, useRef, useState } from 'react'

type Props = {
  reducedMotion: boolean
}

export function ImacStage({ reducedMotion }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    const host = hostRef.current
    if (!host) return

    let disposed = false
    let raf = 0
    let detach: (() => void) | null = null

    const drag = { active: false, x: 0, y: 0, yaw: 0.35, pitch: -0.12 }

    void (async () => {
      try {
        const THREE = await import('three')
        if (disposed || !hostRef.current) return

        const width = host.clientWidth || 220
        const height = host.clientHeight || 220
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100)
        camera.position.set(0, 0.15, 3.2)

        const webgl = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        webgl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        webgl.setSize(width, height)
        webgl.domElement.style.width = '100%'
        webgl.domElement.style.height = '100%'
        webgl.domElement.style.cursor = 'grab'
        webgl.domElement.style.touchAction = 'none'
        host.appendChild(webgl.domElement)

        scene.add(new THREE.AmbientLight(0xffffff, 0.85))
        const key = new THREE.DirectionalLight(0xffffff, 0.75)
        key.position.set(2, 3, 4)
        scene.add(key)

        const group = new THREE.Group()
        scene.add(group)

        const loader = new THREE.TextureLoader()
        const texture = await new Promise<InstanceType<typeof THREE.Texture>>((resolve, reject) => {
          loader.load('/icons/imac-256.webp', resolve, undefined, reject)
        })
        if (disposed) {
          texture.dispose()
          webgl.dispose()
          webgl.domElement.remove()
          return
        }
        texture.colorSpace = THREE.SRGBColorSpace

        const bodyMat = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.45,
          metalness: 0.15,
        })
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.15, 0.12), bodyMat)
        group.add(body)

        const standMat = new THREE.MeshStandardMaterial({
          color: 0xd0d4d8,
          roughness: 0.35,
          metalness: 0.4,
        })
        const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.55, 16), standMat)
        stand.position.y = -0.85
        group.add(stand)

        const baseMat = new THREE.MeshStandardMaterial({
          color: 0xc8ccd0,
          roughness: 0.4,
          metalness: 0.35,
        })
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.06, 24), baseMat)
        base.position.y = -1.15
        group.add(base)

        const onDown = (e: PointerEvent) => {
          e.stopPropagation()
          drag.active = true
          drag.x = e.clientX
          drag.y = e.clientY
          webgl.domElement.setPointerCapture(e.pointerId)
          webgl.domElement.style.cursor = 'grabbing'
        }
        const onMove = (e: PointerEvent) => {
          if (!drag.active) return
          e.stopPropagation()
          const dx = e.clientX - drag.x
          const dy = e.clientY - drag.y
          drag.x = e.clientX
          drag.y = e.clientY
          drag.yaw += dx * 0.01
          drag.pitch = Math.max(-0.6, Math.min(0.45, drag.pitch + dy * 0.008))
        }
        const onUp = (e: PointerEvent) => {
          drag.active = false
          if (webgl.domElement.hasPointerCapture(e.pointerId)) {
            webgl.domElement.releasePointerCapture(e.pointerId)
          }
          webgl.domElement.style.cursor = 'grab'
        }
        const onResize = () => {
          if (!hostRef.current) return
          const w = hostRef.current.clientWidth
          const h = hostRef.current.clientHeight
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          webgl.setSize(w, h)
        }

        webgl.domElement.addEventListener('pointerdown', onDown)
        webgl.domElement.addEventListener('pointermove', onMove)
        webgl.domElement.addEventListener('pointerup', onUp)
        webgl.domElement.addEventListener('pointercancel', onUp)
        window.addEventListener('resize', onResize)

        const tick = () => {
          if (disposed) return
          if (!drag.active) drag.yaw += 0.003
          group.rotation.y = drag.yaw
          group.rotation.x = drag.pitch
          webgl.render(scene, camera)
          raf = requestAnimationFrame(tick)
        }
        tick()

        detach = () => {
          cancelAnimationFrame(raf)
          webgl.domElement.removeEventListener('pointerdown', onDown)
          webgl.domElement.removeEventListener('pointermove', onMove)
          webgl.domElement.removeEventListener('pointerup', onUp)
          webgl.domElement.removeEventListener('pointercancel', onUp)
          window.removeEventListener('resize', onResize)
          body.geometry.dispose()
          bodyMat.dispose()
          texture.dispose()
          stand.geometry.dispose()
          standMat.dispose()
          base.geometry.dispose()
          baseMat.dispose()
          webgl.dispose()
          webgl.domElement.remove()
        }
      } catch {
        if (!disposed) setFailed(true)
      }
    })()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      detach?.()
    }
  }, [reducedMotion])

  if (reducedMotion || failed) {
    return (
      <div className="mac-palco mac-palco--static" aria-hidden="true">
        <img src="/icons/imac-256.webp" alt="" width={150} height={168} />
      </div>
    )
  }

  return <div className="mac-palco" ref={hostRef} aria-hidden="true" />
}
