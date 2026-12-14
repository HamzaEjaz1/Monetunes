import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'

const regions = [
  { lat: 46, lon: -100, rx: 32, ry: 18 },
  { lat: 63, lon: -152, rx: 16, ry: 8 },
  { lat: -15, lon: -60, rx: 16, ry: 28 },
  { lat: 54, lon: 15, rx: 22, ry: 14 },
  { lat: 8, lon: 20, rx: 20, ry: 28 },
  { lat: 48, lon: 90, rx: 42, ry: 20 },
  { lat: 23, lon: 79, rx: 12, ry: 14 },
  { lat: 36, lon: 138, rx: 8, ry: 12 },
  { lat: -25, lon: 134, rx: 16, ry: 10 },
  { lat: 72, lon: -40, rx: 14, ry: 8 },
]

const cities: Array<[number, number]> = [
  [51.5, -0.1],
  [52.5, 13.4],
  [48.8, 2.3],
  [40.7, -74],
  [34, -118],
  [19.4, -99.1],
  [-23.5, -46.6],
  [6.5, 3.4],
  [-26.2, 28],
  [19.1, 72.8],
  [35.7, 139.7],
  [37.6, 127],
  [-33.9, 151.2],
  [59.3, 18],
  [1.3, 103.8],
  [25.2, 55.3],
]

function isLand(lat: number, lon: number) {
  return regions.some((region) => {
    const dx = (lon - region.lon) / region.rx
    const dy = (lat - region.lat) / region.ry
    return dx * dx + dy * dy < 1
  })
}

function project(lat: number, lon: number, lift = 0) {
  return new THREE.Vector3((lon / 180) * 5.4, (lat / 90) * 2.55, lift)
}

function World() {
  const land = useMemo(() => {
    const count = 2800
    const positions = new Float32Array(count * 3)
    let index = 0
    let guard = 0
    while (index < count && guard < 40000) {
      guard += 1
      const lat = Math.random() * 160 - 80
      const lon = Math.random() * 360 - 180
      if (!isLand(lat, lon)) continue
      const point = project(lat, lon, (Math.random() - 0.5) * 0.04)
      positions[index * 3] = point.x
      positions[index * 3 + 1] = point.y
      positions[index * 3 + 2] = point.z
      index += 1
    }
    return positions
  }, [])

  const cityPositions = useMemo(() => {
    const positions = new Float32Array(cities.length * 3)
    cities.forEach(([lat, lon], index) => {
      const point = project(lat, lon, 0.08)
      positions[index * 3] = point.x
      positions[index * 3 + 1] = point.y
      positions[index * 3 + 2] = point.z
    })
    return positions
  }, [])

  return (
    <>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[land, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#d7d7d7" size={0.035} transparent opacity={0.72} sizeAttenuation depthWrite={false} />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cityPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#d81a37" size={0.09} transparent opacity={1} sizeAttenuation depthWrite={false} />
      </points>
    </>
  )
}

function Arcs({ progress }: { progress: RefObject<number> }) {
  const ref = useRef<THREE.Points>(null)
  const count = 160
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const curves = Array.from({ length: 10 }, (_, index) => {
      const startCity = cities[index % cities.length]
      const endCity = cities[(index * 3 + 4) % cities.length]
      const start = project(startCity[0], startCity[1], 0.08)
      const end = project(endCity[0], endCity[1], 0.08)
      const mid = start.clone().lerp(end, 0.5)
      mid.z = 0.7 + (index % 3) * 0.15
      return new THREE.QuadraticBezierCurve3(start, mid, end)
    })
    const seeds = Array.from({ length: count }, (_, index) => ({
      curve: index % curves.length,
      t: Math.random(),
      speed: 0.12 + (index % 5) * 0.035,
    }))
    return { positions, curves, seeds }
  }, [])

  useFrame((_, delta) => {
    const attr = ref.current?.geometry.getAttribute('position')
    if (!attr) return
    const gather = progress.current ?? 0
    data.seeds.forEach((seed, index) => {
      seed.t = (seed.t + delta * seed.speed) % 1
      const point = data.curves[seed.curve].getPoint(seed.t)
      const center = new THREE.Vector3(0, 0, 0.2)
      point.lerp(center, gather * 0.72)
      attr.setXYZ(index, point.x, point.y, point.z)
    })
    attr.needsUpdate = true
  })

  return (
    <>
      {data.curves.map((curve, index) => (
        <mesh key={index}>
          <tubeGeometry args={[curve, 32, 0.008, 5, false]} />
          <meshBasicMaterial color="#d81a37" transparent opacity={0.35} />
        </mesh>
      ))}
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ff4d67" size={0.055} transparent opacity={0.95} sizeAttenuation depthWrite={false} />
      </points>
    </>
  )
}

function Scene({ progress }: { progress: RefObject<number> }) {
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const p = progress.current ?? 0
    group.current.rotation.x = -0.45 + Math.sin(clock.elapsedTime * 0.25) * 0.05
    group.current.rotation.y = Math.sin(clock.elapsedTime * 0.18) * 0.18 + p * 0.4
    group.current.position.z = p * 0.6
  })

  return (
    <group ref={group}>
      <World />
      <Arcs progress={progress} />
    </group>
  )
}

export function RoyaltyGlobe({ progress }: { progress: RefObject<number> }) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 7.2], fov: 38 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene progress={progress} />
    </Canvas>
  )
}
