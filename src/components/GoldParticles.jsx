import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 80, mobile = false }) {
  const mesh = useRef()
  const actualCount = mobile ? 30 : count

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(actualCount * 3)
    const sz = new Float32Array(actualCount)
    for (let i = 0; i < actualCount; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4
      sz[i] = Math.random() * 0.015 + 0.004
    }
    return [pos, sz]
  }, [actualCount])

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.12
    for (let i = 0; i < actualCount; i++) {
      const i3 = i * 3
      mesh.current.geometry.attributes.position.array[i3 + 1] =
        positions[i3 + 1] + Math.sin(t + i * 0.4) * 0.08
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.y = t * 0.04
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#B8963E"
        size={0.012}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

export default function GoldParticles({ className = '', count = 80 }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        dpr={[1, 1.5]}
      >
        <Particles count={count} mobile={isMobile} />
      </Canvas>
    </div>
  )
}
