import React, { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { CUSTOMERS } from '../data/customers.js'

function FruitShape({ type, position = [0, 0, 0], scale = 1 }) {
  const common = { castShadow: true, receiveShadow: true }
  const leaf = '#3f9b57'

  if (type === 'banana') {
    return (
      <group position={position} scale={scale}>
        {[-0.18, 0, 0.18].map((x, i) => (
          <mesh key={i} position={[x, 0.04 + (i === 1 ? 0.04 : 0), 0]} rotation={[0, 0, (i - 1) * 0.2 - 0.45]} {...common}>
            <capsuleGeometry args={[0.105, 0.38, 5, 10]} />
            <meshStandardMaterial color="#f6ce42" roughness={0.48} />
          </mesh>
        ))}
        <mesh position={[0, 0.27, 0]} rotation={[0, 0, -0.2]} {...common}>
          <coneGeometry args={[0.07, 0.12, 8]} />
          <meshStandardMaterial color="#72552e" />
        </mesh>
      </group>
    )
  }

  if (type === 'strawberry') {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, 0, 0]} rotation={[Math.PI, 0, 0]} {...common}>
          <coneGeometry args={[0.22, 0.46, 16]} />
          <meshStandardMaterial color="#e94b65" roughness={0.42} />
        </mesh>
        {[-0.1, 0, 0.1].map((x, i) => (
          <mesh key={i} position={[x, 0.24, 0]} rotation={[0, 0, (i - 1) * 0.45]} {...common}>
            <coneGeometry args={[0.09, 0.18, 5]} />
            <meshStandardMaterial color={leaf} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === 'grape') {
    const grapes = [[0, 0.12, 0], [-0.14, 0.03, 0.02], [0.14, 0.02, 0.01], [-0.08, -0.12, 0.03], [0.08, -0.13, 0.02], [0, -0.25, 0.02], [0.02, 0.25, 0]]
    return (
      <group position={position} scale={scale}>
        {grapes.map((p, i) => (
          <mesh key={i} position={p} {...common}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color={i % 2 ? '#7657b5' : '#8b68c9'} roughness={0.32} />
          </mesh>
        ))}
        <mesh position={[0.02, 0.39, 0]} rotation={[0, 0, -0.25]} {...common}>
          <cylinderGeometry args={[0.025, 0.035, 0.2, 7]} />
          <meshStandardMaterial color="#6d8742" />
        </mesh>
      </group>
    )
  }

  if (type === 'pineapple') {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, -0.02, 0]} scale={[0.78, 1.1, 0.72]} {...common}>
          <sphereGeometry args={[0.27, 18, 18]} />
          <meshStandardMaterial color="#e5b43e" roughness={0.62} />
        </mesh>
        {[-0.12, -0.04, 0.04, 0.12].map((x, i) => (
          <mesh key={i} position={[x, 0.37 + (i === 1 || i === 2 ? 0.04 : 0), 0]} rotation={[0, 0, (i - 1.5) * 0.28]} {...common}>
            <coneGeometry args={[0.08, 0.38, 5]} />
            <meshStandardMaterial color={i % 2 ? '#4d9c5b' : '#70b66c'} />
          </mesh>
        ))}
      </group>
    )
  }

  if (type === 'watermelon') {
    return (
      <group position={position} scale={scale}>
        <mesh scale={[1.2, 0.72, 0.78]} {...common}>
          <sphereGeometry args={[0.31, 24, 20]} />
          <meshStandardMaterial color="#4eaa68" roughness={0.5} />
        </mesh>
        <mesh position={[0.05, 0.2, 0.03]} scale={[0.95, 0.08, 0.65]} {...common}>
          <sphereGeometry args={[0.31, 20, 12]} />
          <meshStandardMaterial color="#76bd68" roughness={0.55} />
        </mesh>
      </group>
    )
  }

  if (type === 'mango') {
    return (
      <group position={position} scale={scale} rotation={[0, 0, -0.25]}>
        <mesh scale={[0.78, 1.18, 0.78]} {...common}>
          <sphereGeometry args={[0.29, 24, 20]} />
          <meshStandardMaterial color="#f0a33d" roughness={0.4} />
        </mesh>
        <mesh position={[0.03, 0.34, 0]} rotation={[0, 0, -0.4]} {...common}>
          <coneGeometry args={[0.07, 0.14, 7]} />
          <meshStandardMaterial color="#73512f" />
        </mesh>
        <mesh position={[0.17, 0.35, 0]} rotation={[0, 0, 0.5]} {...common}>
          <sphereGeometry args={[0.11, 12, 8]} />
          <meshStandardMaterial color="#4b9b54" />
        </mesh>
      </group>
    )
  }

  if (type === 'lemon') {
    return (
      <group position={position} scale={scale} rotation={[0, 0, -0.22]}>
        <mesh scale={[1.18, 0.72, 0.72]} {...common}>
          <sphereGeometry args={[0.29, 22, 18]} />
          <meshStandardMaterial color="#ead64d" roughness={0.42} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.32, 0, 0]} rotation={[0, 0, side * Math.PI / 2]} {...common}>
            <coneGeometry args={[0.075, 0.16, 8]} />
            <meshStandardMaterial color="#d6bd3b" />
          </mesh>
        ))}
        <mesh position={[0.1, 0.2, 0]} rotation={[0, 0, 0.55]} {...common}>
          <sphereGeometry args={[0.1, 12, 8]} />
          <meshStandardMaterial color="#4b9b54" />
        </mesh>
      </group>
    )
  }

  if (type === 'pear') {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, -0.08, 0]} scale={[0.95, 1.1, 0.88]} {...common}>
          <sphereGeometry args={[0.25, 20, 18]} />
          <meshStandardMaterial color="#a8bd59" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.16, 0]} scale={[0.66, 0.9, 0.66]} {...common}>
          <sphereGeometry args={[0.2, 18, 16]} />
          <meshStandardMaterial color="#b9c96b" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.37, 0]} rotation={[0, 0, -0.12]} {...common}>
          <cylinderGeometry args={[0.018, 0.026, 0.12, 7]} />
          <meshStandardMaterial color="#75512e" />
        </mesh>
        <mesh position={[0.12, 0.38, 0]} rotation={[0, 0, -0.5]} {...common}>
          <sphereGeometry args={[0.09, 12, 8]} />
          <meshStandardMaterial color="#4a9b56" />
        </mesh>
      </group>
    )
  }

  const color = type === 'apple' ? '#e64f4a' : '#f39a38'
  return (
    <group position={position} scale={scale}>
      <mesh scale={type === 'apple' ? [0.9, 0.96, 0.9] : [1, 1, 1]} {...common}>
        <sphereGeometry args={[0.29, 24, 20]} />
        <meshStandardMaterial color={color} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation={[0, 0, -0.15]} {...common}>
        <cylinderGeometry args={[0.025, 0.035, 0.12, 7]} />
        <meshStandardMaterial color="#75512e" />
      </mesh>
      <mesh position={[0.12, 0.31, 0]} rotation={[0, 0, -0.5]} {...common}>
        <sphereGeometry args={[0.1, 12, 8]} />
        <meshStandardMaterial color="#4a9b56" />
      </mesh>
    </group>
  )
}

function ProductDisplay({ product, position, onSelect, pickedQty = 0, rotationY = 0, scale = 1 }) {
  const fruitOffsets = [
    [-0.48, 0.98, -0.22], [-0.16, 1.02, -0.25], [0.18, 0.99, -0.2],
    [0.48, 1.0, -0.18], [-0.3, 1.0, 0.2], [0.12, 1.0, 0.2], [0.43, 1.0, 0.2],
  ]
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Timber produce table with four legs and a shallow fruit crate. */}
      {[-0.68, 0.68].map((x) => [-0.43, 0.43].map((z) => (
        <mesh key={`${x}-${z}`} position={[x, 0.29, z]} castShadow>
          <boxGeometry args={[0.09, 0.58, 0.09]} />
          <meshStandardMaterial color="#80502f" roughness={0.82} />
        </mesh>
      )))}
      <RoundedBox args={[1.72, 0.13, 1.2]} radius={0.035} smoothness={3} position={[0, 0.62, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#c58a52" roughness={0.76} />
      </RoundedBox>
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[1.57, 0.22, 1.04]} />
        <meshStandardMaterial color="#d8a16a" roughness={0.78} />
      </mesh>
      {[-0.76, 0.76].map((x) => (
        <mesh key={x} position={[x, 0.88, 0]} castShadow>
          <boxGeometry args={[0.07, 0.24, 1.08]} />
          <meshStandardMaterial color="#a86c3e" roughness={0.8} />
        </mesh>
      ))}
      {[-0.5, 0.5].map((z) => (
        <mesh key={z} position={[0, 0.88, z]} castShadow>
          <boxGeometry args={[1.56, 0.24, 0.07]} />
          <meshStandardMaterial color="#a86c3e" roughness={0.8} />
        </mesh>
      ))}
      {/* Red-and-cream market cloth, inspired by the reference produce stalls. */}
      <mesh position={[0, 0.57, 0.615]}>
        <boxGeometry args={[1.7, 0.22, 0.035]} />
        <meshStandardMaterial color="#f5eee0" roughness={0.9} />
      </mesh>
      {Array.from({ length: 8 }).map((_, index) => (
        <mesh key={index} position={[-0.74 + index * 0.21, 0.57, 0.638]}>
          <boxGeometry args={[0.105, 0.22, 0.012]} />
          <meshStandardMaterial color={index % 2 ? '#f4e9d8' : '#d65d50'} roughness={0.88} />
        </mesh>
      ))}
      {fruitOffsets.slice(0, Math.max(0, fruitOffsets.length - pickedQty)).map((offset, index) => (
        <FruitShape key={index} type={product.type} position={offset} scale={product.type === 'watermelon' ? 0.64 : 0.59} />
      ))}
      <mesh position={[0, 0.92, 0]} onClick={(event) => { event.stopPropagation(); onSelect(product.id) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = 'auto' }}>
        <boxGeometry args={[1.62, 0.58, 1.08]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <Html position={[0, 1.22, 0.68]} center distanceFactor={8} transform={false} occlude={false}>
        <div className="three-fruit-label" dir="auto">
          <b lang="ar" dir="rtl">{product.arabic}</b>
          <small>{product.name}</small>
          <small className="three-fruit-price">Rp {product.price.toLocaleString('id-ID')}</small>
        </div>
      </Html>
    </group>
  )
}

// Shopper routes keep a wide central aisle clear between the timber produce tables.
const CUSTOMER_ROUTES = [
  [[-6.2, 5.2], [-6.2, -5.1], [6.2, -5.1], [6.2, 5.2]],
  [[6.2, 5.2], [6.2, -5.1], [-6.2, -5.1], [-6.2, 5.2]],
  [[-5.8, 5.2], [-5.8, 2.5], [-5.8, -5.1], [6.2, -5.1], [6.2, 5.2]],
  [[5.8, 5.2], [6.2, 5.2], [6.2, -5.1], [-6.2, -5.1], [-6.2, 5.2]],
]

const FRUIT_SHELF_POINTS = {
  apple: [-3.55, -3.55],
  banana: [-3.55, -1.78],
  orange: [-3.55, 0.0],
  strawberry: [-3.55, 1.78],
  grape: [-3.55, 3.5],
  watermelon: [3.55, -3.55],
  pineapple: [3.55, -1.78],
  mango: [3.55, 0.0],
  lemon: [3.55, 1.78],
  pear: [3.55, 3.5],
}
const AISLE_CENTER = 0
const CHECKOUT_POINT = [0, 5.45]
const SHOP_ENTRY = [0, 5.35]
const QUEUE_POSITIONS = [[2.75, 5.55], [1.55, 5.65], [-1.55, 5.65]]

function makeShoppingRoute(order = []) {
  const stops = [SHOP_ENTRY, [AISLE_CENTER, 3.95], [AISLE_CENTER, -4.45]]
  order.forEach((line) => {
    const target = FRUIT_SHELF_POINTS[line.id]
    if (!target) return
    stops.push([AISLE_CENTER, target[1]], target, [AISLE_CENTER, target[1]])
  })
  stops.push([AISLE_CENTER, 4.45])
  return stops
}

function ShoppingTrolley({ profile, items = [] }) {
  const metal = '#9aa9a0'
  const cargo = items.flatMap((item) => Array.from({ length: item.qty || 1 }, () => item)).slice(0, 10)
  return (
    <group position={[0, 0, 0.68]} rotation={[0, 0, 0]}>
      {/* Four-wheel trolley frame */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[0.72, 0.055, 0.62]} />
        <meshStandardMaterial color={metal} metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.76, 0.02]} castShadow>
        <boxGeometry args={[0.72, 0.52, 0.62]} />
        <meshStandardMaterial color={profile.bag || '#d7a65a'} transparent opacity={0.16} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.76, 0.02]}>
        <boxGeometry args={[0.72, 0.52, 0.62]} />
        <meshStandardMaterial color={metal} wireframe metalness={0.7} roughness={0.35} />
      </mesh>
      {cargo.map((item, index) => (
        <FruitShape
          key={`${item.id}-${index}`}
          type={item.type}
          position={[-0.22 + (index % 3) * 0.22, 0.91 + Math.floor(index / 3) * 0.055, -0.17 + Math.floor(index / 3) * 0.19]}
          scale={0.34}
        />
      ))}
      {[-0.33, 0.33].map((x) => [-0.25, 0.29].map((z) => (
        <mesh key={`${x}-${z}`} position={[x, 0.1, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.095, 0.025, 8, 16]} />
          <meshStandardMaterial color="#53635d" metalness={0.35} roughness={0.55} />
        </mesh>
      )))}
      <mesh position={[0, 1.05, -0.38]} rotation={[0.35, 0, 0]} castShadow>
        <boxGeometry args={[0.72, 0.045, 0.05]} />
        <meshStandardMaterial color="#6f8177" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[-0.32, 0.79, -0.28]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[0.035, 0.6, 0.045]} />
        <meshStandardMaterial color={metal} metalness={0.55} />
      </mesh>
      <mesh position={[0.32, 0.79, -0.28]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[0.035, 0.6, 0.045]} />
        <meshStandardMaterial color={metal} metalness={0.55} />
      </mesh>
    </group>
  )
}

function HandBasket({ profile }) {
  return (
    <group position={[0.48, 0.72, 0.43]} rotation={[0.08, 0.1, -0.12]}>
      <mesh position={[0, -0.02, 0]} castShadow>
        <boxGeometry args={[0.3, 0.22, 0.25]} />
        <meshStandardMaterial color={profile.bag || '#d7a65a'} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[0.12, 0.018, 6, 16, Math.PI]} />
        <meshStandardMaterial color="#8f6a3d" roughness={0.65} />
      </mesh>
    </group>
  )
}

function Customer({ profile, route, active, queued, queueIndex = -1, index, order, checkoutReady, dialogueStep, pickedItemIds = [], cartItems = [], onAutoPickProduct, buyerDialogueArabic = '', faceToFace = false }) {
  const ref = useRef()
  const [picking, setPicking] = useState(false)
  const pickingRef = useRef(false)
  const leftArm = useRef()
  const rightArm = useRef()
  const leftLeg = useRef()
  const rightLeg = useRef()
  const waypoint = useRef(0)
  const pauseRemaining = useRef(0)
  const pausedWaypoint = useRef(-1)
  const autoPickWaypoint = useRef(-1)
  const autoPickElapsed = useRef(0)
  const phase = index * 1.7
  const orderKey = order.map((line) => `${line.id}:${line.qty}`).join('|')
  const shoppingRoute = makeShoppingRoute(order)

  useEffect(() => {
    waypoint.current = 0
    pauseRemaining.current = 0
    pausedWaypoint.current = -1
    autoPickWaypoint.current = -1
    autoPickElapsed.current = 0
  }, [active, queued, queueIndex, orderKey, checkoutReady, dialogueStep])

  useFrame((state, delta) => {
    const group = ref.current
    if (!group) return

    const checkoutRoute = [[AISLE_CENTER, 4.45], [0, 5.05], CHECKOUT_POINT]
    const activeStops = checkoutReady
      ? checkoutRoute
      : active && dialogueStep !== 'shopping'
        ? [SHOP_ENTRY]
        : shoppingRoute
    const waitingSpot = QUEUE_POSITIONS[Math.max(0, Math.min(QUEUE_POSITIONS.length - 1, queueIndex))]
    const routeStops = active ? activeStops : queued ? [waitingSpot] : route
    const lastIndex = Math.max(0, routeStops.length - 1)
    const currentIndex = Math.min(waypoint.current, lastIndex)
    const target = routeStops[currentIndex] ?? route[0]
    let dx = target[0] - group.position.x
    let dz = target[1] - group.position.z
    let distance = Math.sqrt(dx * dx + dz * dz)

    let waitingAtShelf = false
    let pickingAtShelf = false
    if (distance < 0.18) {
      const shelfEntry = active && !checkoutReady
        ? Object.entries(FRUIT_SHELF_POINTS).find(([, [sx, sz]]) => Math.hypot(sx - target[0], sz - target[1]) < 0.08)
        : null
      const isShelfStop = Boolean(shelfEntry)
      if (isShelfStop) {
        const shelfProductId = shelfEntry[0]
        const itemPicked = pickedItemIds.includes(shelfProductId)
        if (!itemPicked) {
          // Shopper pauses, reaches for the requested fruit, and picks it automatically.
          waitingAtShelf = true
          pickingAtShelf = true
          pausedWaypoint.current = -1
          pauseRemaining.current = 0
          if (autoPickWaypoint.current !== currentIndex) {
            autoPickElapsed.current += delta
            if (autoPickElapsed.current >= 1.25) {
              autoPickWaypoint.current = currentIndex
              autoPickElapsed.current = 0
              onAutoPickProduct?.(shelfProductId)
            }
          }
        } else {
          autoPickElapsed.current = 0
          if (pausedWaypoint.current !== currentIndex) {
            pausedWaypoint.current = currentIndex
            pauseRemaining.current = 0.72
          }
          pauseRemaining.current = Math.max(0, pauseRemaining.current - delta)
          waitingAtShelf = pauseRemaining.current > 0
        }
      }
      if (!waitingAtShelf) {
        if (active) {
          if (waypoint.current < lastIndex) waypoint.current += 1
        } else if (!queued) {
          waypoint.current = (waypoint.current + 1) % route.length
        }
      }
    }

    if (pickingRef.current !== pickingAtShelf) {
      pickingRef.current = pickingAtShelf
      setPicking(pickingAtShelf)
    }
    const walking = distance > 0.18 && !waitingAtShelf
    const time = state.clock.elapsedTime * 7.5 + phase

    if (walking && distance > 0.0001) {
      const speed = active ? 1.15 : 0.5 + (index % 2) * 0.08
      const step = Math.min(distance, speed * delta)
      group.position.x += (dx / distance) * step
      group.position.z += (dz / distance) * step
      const desiredRotation = Math.atan2(dx, dz)
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, desiredRotation, 8, delta)
    }
    if ((queued && distance < 0.24) || (active && checkoutReady && currentIndex >= lastIndex && distance < 0.28)) {
      const desiredRotation = Math.atan2(0 - group.position.x, 3.2 - group.position.z)
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, desiredRotation, 8, delta)
    }

    group.position.y = -0.46 + (walking ? Math.abs(Math.sin(time)) * 0.035 : 0)
    const speakingAtCounter = active && checkoutReady && faceToFace && ['price', 'payment'].includes(dialogueStep)
    if (leftArm.current) leftArm.current.rotation.x = pickingAtShelf ? -0.34 + Math.sin(time * 0.7) * 0.08 : walking ? Math.sin(time) * 0.42 : speakingAtCounter ? -0.42 + Math.sin(time * 1.2) * 0.16 : 0.04
    if (rightArm.current) rightArm.current.rotation.x = pickingAtShelf ? -1.18 + Math.sin(time * 1.25) * 0.14 : walking ? -Math.sin(time) * 0.42 : speakingAtCounter ? -0.62 + Math.sin(time * 1.4 + 1) * 0.18 : -0.04
    if (leftLeg.current) leftLeg.current.rotation.x = walking ? -Math.sin(time) * 0.38 : 0
    if (rightLeg.current) rightLeg.current.rotation.x = walking ? Math.sin(time) * 0.38 : 0
  })

  return (
    <group ref={ref} position={[route[0][0], -0.46, route[0][1]]}>
      {active && (
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.31, 0.43, 28]} />
          <meshBasicMaterial color="#e8b34f" transparent opacity={0.82} />
        </mesh>
      )}
      {(active || queued) && (
        <Html position={[0, 2.15, 0]} center distanceFactor={9} occlude={false}>
          <div className={`three-customer-tag ${active && faceToFace ? 'three-customer-speaking' : ''}`}>
            <b>{profile.name}</b>
            <small dir="rtl" lang="ar">{active ? checkoutReady ? 'إِلَى الصُّنْدُوقِ' : picking ? 'يَأْخُذُ الْفَاكِهَةَ' : dialogueStep === 'greeting' || dialogueStep === 'request' ? 'يَتَحَدَّثُ' : 'يَتَسَوَّقُ' : `الدَّوْرُ ${queueIndex + 1} · يَنْتَظِرُ`}</small>
            {active && faceToFace && ['price', 'payment'].includes(dialogueStep) && buyerDialogueArabic && (
              <span className="three-world-speech buyer-world-speech" dir="rtl" lang="ar">{buyerDialogueArabic}</span>
            )}
          </div>
        </Html>
      )}
      {/* Torso */}
      <mesh position={[0, 0.96, 0]} castShadow>
        <capsuleGeometry args={[0.235, 0.56, 5, 12]} />
        <meshStandardMaterial color={profile.shirt} roughness={0.82} />
      </mesh>
      {/* Head and hair */}
      <mesh position={[0, 1.62, 0]} castShadow>
        <sphereGeometry args={[0.255, 18, 16]} />
        <meshStandardMaterial color={profile.skin} roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.75, -0.035]} castShadow>
        <sphereGeometry args={[0.255, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.57]} />
        <meshStandardMaterial color={profile.hair} roughness={0.9} />
      </mesh>
      <mesh position={[-0.09, 1.62, 0.225]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#302b28" />
      </mesh>
      <mesh position={[0.09, 1.62, 0.225]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#302b28" />
      </mesh>
      {/* Walking arms */}
      <group ref={leftArm} position={[-0.27, 1.19, 0]}>
        <mesh position={[0, -0.22, 0]} rotation={[0, 0, -0.08]} castShadow>
          <capsuleGeometry args={[0.075, 0.34, 4, 8]} />
          <meshStandardMaterial color={profile.skin} roughness={0.84} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.27, 1.19, 0]}>
        <mesh position={[0, -0.22, 0]} rotation={[0, 0, 0.08]} castShadow>
          <capsuleGeometry args={[0.075, 0.34, 4, 8]} />
          <meshStandardMaterial color={profile.skin} roughness={0.84} />
        </mesh>
      </group>
      {/* Legs */}
      <group ref={leftLeg} position={[-0.12, 0.48, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.35, 4, 8]} />
          <meshStandardMaterial color={profile.pants} roughness={0.86} />
        </mesh>
        <mesh position={[0, -0.4, 0.07]} castShadow>
          <boxGeometry args={[0.17, 0.1, 0.29]} />
          <meshStandardMaterial color="#51473e" />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.12, 0.48, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.35, 4, 8]} />
          <meshStandardMaterial color={profile.pants} roughness={0.86} />
        </mesh>
        <mesh position={[0, -0.4, 0.07]} castShadow>
          <boxGeometry args={[0.17, 0.1, 0.29]} />
          <meshStandardMaterial color="#51473e" />
        </mesh>
      </group>
      {/* Each shopper carries a hand basket and pushes an individual trolley. */}
      <HandBasket profile={profile} />
      <ShoppingTrolley profile={profile} items={active ? cartItems : []} />
    </group>
  )
}

function CustomersWalking({ activeCustomerId, queuedCustomerIds = [], activeCustomerOrder, customerOrderReady, customerDialogueStep, pickedItemIds = [], cartItems = [], onAutoPickProduct, buyerDialogueArabic = "", faceToFace = false }) {
  return (
    <group>
      {CUSTOMERS.map((profile, index) => {
        const queueIndex = queuedCustomerIds.indexOf(profile.id)
        return (
          <Customer
            key={profile.id}
            profile={profile}
            route={CUSTOMER_ROUTES[index]}
            index={index}
            active={activeCustomerId === profile.id}
            queued={queueIndex >= 0}
            queueIndex={queueIndex}
            order={activeCustomerId === profile.id ? activeCustomerOrder : []}
            checkoutReady={activeCustomerId === profile.id && customerOrderReady}
            dialogueStep={customerDialogueStep}
            pickedItemIds={activeCustomerId === profile.id ? pickedItemIds : []}
            cartItems={activeCustomerId === profile.id ? cartItems : []}
            onAutoPickProduct={activeCustomerId === profile.id ? onAutoPickProduct : undefined}
            buyerDialogueArabic={activeCustomerId === profile.id ? buyerDialogueArabic : ''}
            faceToFace={activeCustomerId === profile.id && faceToFace}
          />
        )
      })}
    </group>
  )
}

function CashierCharacter({ position = [4.35, -0.45, 3.55], showInteraction = false, customerName = "Pelanggan", sellerDialogueArabic = "", dialogueStep = "greeting" }) {
  const leftArm = useRef()
  const rightArm = useRef()
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const speaking = showInteraction && ["price", "payment"].includes(dialogueStep)
    if (leftArm.current) leftArm.current.rotation.x = THREE.MathUtils.damp(leftArm.current.rotation.x, speaking ? -0.55 + Math.sin(time * 1.6) * 0.18 : -0.12, 7, delta)
    if (rightArm.current) rightArm.current.rotation.x = THREE.MathUtils.damp(rightArm.current.rotation.x, speaking ? -0.8 + Math.sin(time * 1.35 + 1) * 0.2 : -0.12, 7, delta)
  })
  return (
    <group position={position}>
      {/* Friendly shopkeeper standing behind the checkout counter */}
      <mesh position={[0, 1.02, 0]} castShadow>
        <capsuleGeometry args={[0.25, 0.62, 5, 12]} />
        <meshStandardMaterial color="#2f815b" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.72, 0.02]} castShadow>
        <sphereGeometry args={[0.255, 18, 16]} />
        <meshStandardMaterial color="#d99b70" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.86, -0.025]} castShadow>
        <sphereGeometry args={[0.255, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color="#49382f" roughness={0.9} />
      </mesh>
      <mesh position={[-0.09, 1.72, 0.24]}>
        <sphereGeometry args={[0.023, 8, 8]} />
        <meshBasicMaterial color="#302b28" />
      </mesh>
      <mesh position={[0.09, 1.72, 0.24]}>
        <sphereGeometry args={[0.023, 8, 8]} />
        <meshBasicMaterial color="#302b28" />
      </mesh>
      <mesh position={[0, 0.98, 0.245]}>
        <boxGeometry args={[0.36, 0.43, 0.035]} />
        <meshStandardMaterial color="#f0d9a8" roughness={0.85} />
      </mesh>
      <group ref={leftArm} position={[-0.27, 1.25, 0]} rotation={[0, 0, -0.38]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.36, 4, 8]} />
          <meshStandardMaterial color="#d99b70" />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.27, 1.25, 0]} rotation={[0, 0, 0.38]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.36, 4, 8]} />
          <meshStandardMaterial color="#d99b70" />
        </mesh>
      </group>
      <Html position={[0, 2.22, 0]} center distanceFactor={10}>
        <div className="three-cashier-tag"><b>الْبَائِع</b><small>PENJUAL</small></div>
      </Html>
      {showInteraction && (
        <Html position={[0, 2.7, 0.35]} center distanceFactor={10} occlude={false}>
          <div className="three-cashier-speech">
            <span>الْبَائِع · PENJUAL</span>
            <b dir="rtl" lang="ar">{sellerDialogueArabic || 'أَهْلًا وَسَهْلًا!'}</b>
            <small>Berbicara dengan {customerName}</small>
          </div>
        </Html>
      )}
    </group>
  )
}

function FreezerDisplay({ position }) {
  const packageColors = ['#e96a58', '#e7b64b', '#69a8c9', '#79ad73', '#d77c9b', '#e7a05b']
  return (
    <group position={position}>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 0.34, 1.12]} />
        <meshStandardMaterial color="#d8e5e8" roughness={0.48} />
      </mesh>
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} position={[x, 0.48, 0]}>
          <boxGeometry args={[0.08, 0.58, 1.12]} />
          <meshStandardMaterial color="#c7dfe5" roughness={0.4} />
        </mesh>
      ))}
      {[-0.52, 0.52].map((z) => (
        <mesh key={z} position={[0, 0.48, z]}>
          <boxGeometry args={[1.5, 0.58, 0.08]} />
          <meshStandardMaterial color="#c7dfe5" roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.73, 0]}>
        <boxGeometry args={[1.45, 0.045, 1.03]} />
        <meshStandardMaterial color="#a8d6e5" transparent opacity={0.22} roughness={0.16} depthWrite={false} />
      </mesh>
      {packageColors.map((color, index) => (
        <RoundedBox key={index} args={[0.27, 0.28, 0.26]} radius={0.025} smoothness={2} position={[-0.47 + (index % 3) * 0.47, 0.5, -0.25 + Math.floor(index / 3) * 0.48]} castShadow>
          <meshStandardMaterial color={color} roughness={0.48} />
        </RoundedBox>
      ))}
      <mesh position={[0, 0.1, 0.59]}>
        <boxGeometry args={[1.25, 0.12, 0.035]} />
        <meshStandardMaterial color="#7d9b9d" />
      </mesh>
    </group>
  )
}

function CheckoutCounter({ position = [0, -0.45, 4.35], total = 0, scannedCount = 0, scanCount = 0, cashierOpen = false }) {
  return (
    <group position={position}>
      {/* Customer-facing checkout desk with red trim and a moving-belt surface. */}
      <RoundedBox args={[3.55, 0.9, 1.42]} radius={0.1} smoothness={4} position={[0, 0.46, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#d8e0e6" roughness={0.62} />
      </RoundedBox>
      <RoundedBox args={[3.62, 0.14, 1.48]} radius={0.06} smoothness={4} position={[0, 0.94, 0]} castShadow>
        <meshStandardMaterial color="#f7f3e9" roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[3.58, 0.14, 0.06]} radius={0.025} smoothness={3} position={[0, 0.72, 0.72]}>
        <meshStandardMaterial color="#d94d48" roughness={0.45} />
      </RoundedBox>
      <RoundedBox args={[1.45, 0.065, 0.9]} radius={0.035} smoothness={3} position={[0.88, 1.035, 0.02]}>
        <meshStandardMaterial color="#30383b" roughness={0.78} />
      </RoundedBox>
      {/* Monitor and illuminated total screen. */}
      <group position={[-0.98, 1.0, -0.16]}>
        <mesh position={[0, 0.46, 0]} rotation={[-0.13, 0, 0]} castShadow>
          <boxGeometry args={[1.02, 0.74, 0.12]} />
          <meshStandardMaterial color="#242d36" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.46, 0.066]} rotation={[-0.13, 0, 0]}>
          <planeGeometry args={[0.9, 0.6]} />
          <meshBasicMaterial color="#101d28" />
        </mesh>
        <mesh position={[0, 0.05, 0]}><boxGeometry args={[0.12, 0.34, 0.12]} /><meshStandardMaterial color="#9aa7aa" metalness={0.35} /></mesh>
        <mesh position={[0, -0.1, 0]}><boxGeometry args={[0.64, 0.08, 0.38]} /><meshStandardMaterial color="#4e5b63" /></mesh>
        <Html position={[0, 0.47, 0.075]} center distanceFactor={5.5} transform occlude={false}>
          <div className="three-pos-screen">
            <small>{cashierOpen ? 'TOTAL BELANJA' : 'KASIR FRUITOPIA'}</small>
            <b>Rp {total.toLocaleString('id-ID')}</b>
            <span>{scannedCount}/{scanCount} ITEM TERSCAN</span>
          </div>
        </Html>
      </group>
      {/* Barcode scanner with red scan window. */}
      <RoundedBox args={[0.4, 0.12, 0.34]} radius={0.04} smoothness={3} position={[-0.08, 1.02, 0.45]}>
        <meshStandardMaterial color="#27343a" roughness={0.38} />
      </RoundedBox>
      <mesh position={[-0.08, 1.09, 0.45]}>
        <boxGeometry args={[0.23, 0.012, 0.19]} />
        <meshBasicMaterial color="#ff5148" />
      </mesh>
      {/* Physical keypad and card terminal. */}
      <group position={[-0.35, 1.02, -0.55]} rotation={[-0.18, 0, 0]}>
        <RoundedBox args={[0.55, 0.1, 0.48]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color="#38454d" />
        </RoundedBox>
        {Array.from({ length: 12 }).map((_, index) => (
          <mesh key={index} position={[-0.19 + (index % 3) * 0.19, 0.065, -0.15 + Math.floor(index / 3) * 0.1]}>
            <boxGeometry args={[0.11, 0.025, 0.065]} />
            <meshStandardMaterial color={index === 11 ? '#55a878' : '#d9e2e5'} />
          </mesh>
        ))}
      </group>
      <group position={[1.45, 1.0, -0.47]} rotation={[-0.12, 0, 0]}>
        <RoundedBox args={[0.48, 0.12, 0.38]} radius={0.045} smoothness={3}>
          <meshStandardMaterial color="#34434b" />
        </RoundedBox>
        <mesh position={[0, 0.07, -0.025]}>
          <planeGeometry args={[0.31, 0.2]} />
          <meshBasicMaterial color="#8bcbb0" />
        </mesh>
        <Html position={[0, 0.09, 0.02]} center distanceFactor={9}>
          <div className="three-terminal-screen"><b>دَفْعٌ</b><small>PAY</small></div>
        </Html>
      </group>
      {/* Cash drawer and receipt printer at the seller's side. */}
      <RoundedBox args={[0.72, 0.13, 0.42]} radius={0.035} smoothness={3} position={[0.7, 0.76, -0.52]}>
        <meshStandardMaterial color="#aeb8bb" metalness={0.25} roughness={0.55} />
      </RoundedBox>
      <mesh position={[0.7, 0.84, -0.52]}><boxGeometry args={[0.48, 0.015, 0.24]} /><meshStandardMaterial color="#4a5559" /></mesh>
      <mesh position={[1.05, 1.03, 0.46]}><boxGeometry args={[0.25, 0.16, 0.2]} /><meshStandardMaterial color="#f2e7d1" /></mesh>
    </group>
  )
}

function WallCooler({ position }) {
  const packColors = ['#4f9ac7', '#f2b64d', '#e96b5a', '#71a66e', '#d77c9b', '#e6a05c']
  return (
    <group position={position}>
      {/* Open cabinet frame: products remain visible through the glass doors. */}
      <mesh position={[0, 1.22, -0.29]} castShadow>
        <boxGeometry args={[2.05, 2.3, 0.12]} />
        <meshStandardMaterial color="#c8dce2" roughness={0.55} />
      </mesh>
      {[-1.04, 1.04].map((x) => (
        <mesh key={x} position={[x, 1.22, 0]}>
          <boxGeometry args={[0.09, 2.38, 0.72]} />
          <meshStandardMaterial color="#e7f0f1" roughness={0.42} metalness={0.12} />
        </mesh>
      ))}
      {[0.07, 2.37].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[2.16, 0.1, 0.72]} />
          <meshStandardMaterial color="#eaf2f2" roughness={0.42} metalness={0.12} />
        </mesh>
      ))}
      {[-0.65, 0, 0.65].map((x, i) => (
        <group key={i} position={[x, 0, 0.02]}>
          {[0.48, 0.98, 1.48, 1.9].map((y, j) => (
            <group key={j}>
              <mesh position={[0, y, -0.02]}>
                <boxGeometry args={[0.58, 0.045, 0.48]} />
                <meshStandardMaterial color="#c6dfe3" roughness={0.55} />
              </mesh>
              {[-0.18, 0, 0.18].map((dx, k) => (
                <RoundedBox key={k} args={[0.12, 0.22, 0.13]} radius={0.018} smoothness={2} position={[dx, y + 0.13, -0.03]} castShadow>
                  <meshStandardMaterial color={packColors[(i + j + k) % packColors.length]} roughness={0.48} />
                </RoundedBox>
              ))}
            </group>
          ))}
        </group>
      ))}
      <mesh position={[0, 1.22, 0.365]}>
        <boxGeometry args={[1.98, 2.16, 0.025]} />
        <meshStandardMaterial color="#9bd2e6" transparent opacity={0.13} roughness={0.12} metalness={0.12} depthWrite={false} />
      </mesh>
      {[-0.66, 0, 0.66].map((x) => (
        <mesh key={x} position={[x, 1.22, 0.39]}>
          <boxGeometry args={[0.035, 2.15, 0.045]} />
          <meshStandardMaterial color="#f6fbfc" metalness={0.3} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0.86, 1.22, 0.42]}>
        <boxGeometry args={[0.035, 0.5, 0.055]} />
        <meshStandardMaterial color="#7e9ca5" metalness={0.45} />
      </mesh>
      <mesh position={[0, 2.46, 0.02]}>
        <boxGeometry args={[2.0, 0.08, 0.7]} />
        <meshStandardMaterial color="#f7fbfa" />
      </mesh>
      <mesh position={[0, 0.02, 0.02]}>
        <boxGeometry args={[2.0, 0.08, 0.7]} />
        <meshStandardMaterial color="#8bb9c9" />
      </mesh>
    </group>
  )
}

function GroceryGondola({ position, rotationY = 0, length = 4.35, accent = '#4f91b9' }) {
  const packColors = ['#e85c4e', '#f0b63d', '#438cc2', '#66a66c', '#d66f9d', '#ed8d3e', '#8066b1']
  const shelfLevels = [0.42, 0.94, 1.46]
  const slots = Array.from({ length: 7 }, (_, index) => -length / 2 + 0.42 + index * ((length - 0.84) / 6))
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox args={[1.2, 0.32, length]} radius={0.055} smoothness={3} position={[0, 0.18, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8b9aa0" roughness={0.55} metalness={0.18} />
      </RoundedBox>
      {shelfLevels.map((y, level) => (
        <group key={level}>
          <RoundedBox args={[1.36, 0.1, length + 0.12]} radius={0.035} smoothness={3} position={[0, y, 0]} castShadow>
            <meshStandardMaterial color={level === 2 ? '#d9e3e7' : '#eef1ee'} roughness={0.48} />
          </RoundedBox>
          {slots.map((z, index) => (
            <group key={index}>
              <RoundedBox args={[0.25, 0.27, 0.28]} radius={0.025} smoothness={2} position={[-0.34, y + 0.18, z]} castShadow>
                <meshStandardMaterial color={packColors[(index + level) % packColors.length]} roughness={0.55} />
              </RoundedBox>
              <RoundedBox args={[0.25, 0.27, 0.28]} radius={0.025} smoothness={2} position={[0.34, y + 0.18, z]} castShadow>
                <meshStandardMaterial color={packColors[(index + level + 3) % packColors.length]} roughness={0.55} />
              </RoundedBox>
            </group>
          ))}
        </group>
      ))}
      {[-0.56, 0.56].map((x) => [-length / 2 + 0.12, length / 2 - 0.12].map((z) => (
        <mesh key={`${x}-${z}`} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.055, 1.55, 0.055]} />
          <meshStandardMaterial color={accent} metalness={0.2} roughness={0.5} />
        </mesh>
      )))}
      <mesh position={[0, 1.75, 0]}>
        <boxGeometry args={[1.3, 0.07, length]} />
        <meshStandardMaterial color={accent} />
      </mesh>
    </group>
  )
}

function TrolleyParking({ position }) {
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[i * 0.18, 0, i * -0.08]}>
          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[0.42, 0.32, 0.52]} />
            <meshStandardMaterial color={i % 2 ? '#2875b9' : '#1766a8'} roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.48, -0.19]}>
            <torusGeometry args={[0.18, 0.025, 6, 14, Math.PI]} />
            <meshStandardMaterial color="#dce8ed" metalness={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function StoreTitleSign() {
  return (
    <Html position={[0, 3.05, -4.72]} center distanceFactor={11} transform={false}>
      <div className="three-store-title"><b>FRUITOPIA MARKET</b><small>سُوقُ الْفَوَاكِهِ</small></div>
    </Html>
  )
}

function Plant({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.2, 0.48, 12]} />
        <meshStandardMaterial color="#d99b64" roughness={0.8} />
      </mesh>
      {[-0.2, -0.08, 0.06, 0.2].map((x, i) => (
        <mesh key={i} position={[x, 0.68 + (i % 2) * 0.08, 0]} rotation={[0, 0, (i - 1.5) * 0.24]} castShadow>
          <coneGeometry args={[0.12, 0.58, 7]} />
          <meshStandardMaterial color={i % 2 ? '#4b9e60' : '#68b875'} />
        </mesh>
      ))}
    </group>
  )
}

function StorageRoom({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.32, 0]} castShadow>
        <boxGeometry args={[1.65, 2.7, 0.18]} />
        <meshStandardMaterial color="#254e76" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.28, 0.105]}>
        <boxGeometry args={[1.28, 2.36, 0.035]} />
        <meshStandardMaterial color="#365d7d" roughness={0.78} />
      </mesh>
      <mesh position={[0.48, 1.28, 0.14]}>
        <boxGeometry args={[0.035, 2.2, 0.04]} />
        <meshStandardMaterial color="#8ca8b7" metalness={0.3} />
      </mesh>
      <mesh position={[0.42, 1.2, 0.19]}>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshStandardMaterial color="#e9c36c" metalness={0.25} />
      </mesh>
      <mesh position={[0, 2.82, 0.12]}>
        <boxGeometry args={[1.8, 0.34, 0.08]} />
        <meshStandardMaterial color="#dce8ed" />
      </mesh>
      <Html position={[0, 2.82, 0.19]} center distanceFactor={9}>
        <div className="three-category-sign"><b>STORAGE</b><small>مَخْزَنٌ</small></div>
      </Html>
      {[-0.72, -0.38].map((x, i) => (
        <group key={i} position={[x, 0, 0.5 + i * 0.08]}>
          <mesh position={[0, 0.34, 0]} castShadow><boxGeometry args={[0.52, 0.62, 0.52]} /><meshStandardMaterial color={i ? '#b9824f' : '#d6a06b'} /></mesh>
          <mesh position={[0, 0.34, 0.27]}><boxGeometry args={[0.3, 0.22, 0.012]} /><meshBasicMaterial color="#f2dfbd" /></mesh>
        </group>
      ))}
    </group>
  )
}

function ProduceWallRack({ position }) {
  const crateColors = ['#d88d42', '#d6a64f', '#6e9f55', '#bd654e', '#e3b85e']
  const fruitColors = ['#e64e42', '#f0a72e', '#73a94c', '#e6c34d', '#b55c83']
  return (
    <group position={position}>
      <mesh position={[0, 1.55, -0.18]} castShadow><boxGeometry args={[4.45, 3.0, 0.18]} /><meshStandardMaterial color="#e6d2bd" /></mesh>
      {[-1.95, -0.98, 0, 0.98, 1.95].map((x, i) => (
        <mesh key={i} position={[x, 1.55, -0.06]}><boxGeometry args={[0.045, 2.9, 0.06]} /><meshStandardMaterial color="#a9784d" /></mesh>
      ))}
      {[0.62, 1.42, 2.22].map((y, row) => (
        <group key={row}>
          <mesh position={[0, y, 0.22]} rotation={[-0.12, 0, 0]} castShadow><boxGeometry args={[4.55, 0.13, 0.92]} /><meshStandardMaterial color="#c88a4e" roughness={0.72} /></mesh>
          {Array.from({ length: 7 }).map((_, col) => (
            <group key={col} position={[-1.92 + col * 0.64, y + 0.18, 0.12]}>
              <mesh position={[0, 0.04, 0]} castShadow><boxGeometry args={[0.56, 0.28, 0.64]} /><meshStandardMaterial color={crateColors[(row + col) % crateColors.length]} roughness={0.78} /></mesh>
              {Array.from({ length: 4 }).map((__, fruit) => (
                <mesh key={fruit} position={[-0.16 + (fruit % 2) * 0.28, 0.23 + (fruit > 1 ? 0.025 : 0), -0.13 + Math.floor(fruit / 2) * 0.24]} castShadow>
                  <sphereGeometry args={[0.105, 10, 9]} /><meshStandardMaterial color={fruitColors[(row + col + fruit) % fruitColors.length]} roughness={0.42} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}
      <mesh position={[0, 3.18, 0.22]}><boxGeometry args={[4.6, 0.12, 0.98]} /><meshStandardMaterial color="#c77f49" /></mesh>
      <Html position={[0, 3.38, 0.25]} center distanceFactor={10}>
        <div className="three-category-sign"><b>FRESH PRODUCE</b><small>خُضَارٌ وَفَوَاكِهُ</small></div>
      </Html>
    </group>
  )
}

function AisleHeader({ position, title, arabic, color = '#247cae' }) {
  return (
    <group position={position}>
      <mesh castShadow><boxGeometry args={[1.5, 0.28, 0.22]} /><meshStandardMaterial color={color} /></mesh>
      <Html position={[0, 0.05, 0.13]} center distanceFactor={9}>
        <div className="three-category-sign"><b>{title}</b><small dir="rtl">{arabic}</small></div>
      </Html>
    </group>
  )
}

function MarketPoster({ position, accent = '#69a75e', title = 'SALE' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.72, 0.9, 0.07]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.55, 0.045]}>
        <planeGeometry args={[0.62, 0.78]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <Html position={[0, 0.55, 0.09]} center distanceFactor={8}>
        <div className="three-sale-poster"><b>{title}</b><small>طَازَجٌ كُلَّ يَوْمٍ</small><strong>FRUIT</strong></div>
      </Html>
    </group>
  )
}

function MarketScale({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.48, 0]} castShadow><cylinderGeometry args={[0.11, 0.15, 0.9, 12]} /><meshStandardMaterial color="#8e9b9b" metalness={0.55} roughness={0.35} /></mesh>
      <mesh position={[0, 0.98, 0]} castShadow><cylinderGeometry args={[0.25, 0.2, 0.1, 20]} /><meshStandardMaterial color="#d5d9d2" metalness={0.35} roughness={0.38} /></mesh>
      <mesh position={[0, 1.25, -0.03]} rotation={[-0.2, 0, 0]} castShadow><boxGeometry args={[0.38, 0.28, 0.09]} /><meshStandardMaterial color="#e8e8dc" /></mesh>
      <mesh position={[0, 1.25, 0.025]} rotation={[-0.2, 0, 0]}><planeGeometry args={[0.29, 0.18]} /><meshBasicMaterial color="#718d7d" /></mesh>
    </group>
  )
}

function MarketBackShelf({ position }) {
  return (
    <group position={position}>
      {[-0.82, 0, 0.82].map((x) => (
        <mesh key={x} position={[x, 0.92, 0]} castShadow><boxGeometry args={[0.08, 1.9, 0.72]} /><meshStandardMaterial color="#9b6742" /></mesh>
      ))}
      {[0.2, 0.86, 1.52].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0]} castShadow><boxGeometry args={[1.8, 0.1, 0.82]} /><meshStandardMaterial color="#c28a53" roughness={0.8} /></mesh>
          {[-0.56, 0, 0.56].map((x, index) => (
            <mesh key={x} position={[x, y + 0.2, 0]} castShadow><boxGeometry args={[0.38, 0.32, 0.42]} /><meshStandardMaterial color={['#d9a14f', '#7fa05a', '#b96950'][index]} /></mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function CameraDirector({ cashierOpen }) {
  const camera = useThree((state) => state.camera)
  const controls = useThree((state) => state.controls)
  const normalPosition = new THREE.Vector3(15.2, 15.6, 19.2)
  const checkoutPosition = new THREE.Vector3(0, 8.4, 14.8)
  const normalTarget = new THREE.Vector3(0, 0.62, -0.15)
  const checkoutTarget = new THREE.Vector3(0, 1.15, 4.15)
  useFrame((_, delta) => {
    const blend = 1 - Math.exp(-delta * 2.6)
    camera.position.lerp(cashierOpen ? checkoutPosition : normalPosition, blend)
    const target = cashierOpen ? checkoutTarget : normalTarget
    if (controls?.target) {
      controls.target.lerp(target, blend)
      controls.update()
    } else {
      camera.lookAt(target)
    }
  })
  return null
}

function StoreEnvironment({ products, onSelectProduct, activeCustomerId, queuedCustomerIds = [], activeCustomerOrder, customerOrderReady, customerDialogueStep, layout = 'layout1', checkoutTotal = 0, scannedCount = 0, scanCount = 0, cashierOpen = false, cartItems = [], pickedItems = {}, onAutoPickProduct, buyerDialogueArabic = "", sellerDialogueArabic = "", faceToFace = false }) {
  const rowZ = [-3.55, -1.78, 0, 1.78, 3.5]
  const productPositions = products.map((product, index) => {
    const side = index < 5 ? -4.78 : 4.78
    const row = index % 5
    const z = rowZ[row] + (layout === 'layout2' ? (row % 2 ? 0.22 : -0.12) : 0)
    return [side, -0.45, z]
  })

  return (
    <group>
      {/* Cream ceramic tile floor, replacing the blue supermarket floor. */}
      <mesh position={[0, -0.59, 0]} receiveShadow>
        <boxGeometry args={[14.2, 0.25, 12.5]} />
        <meshStandardMaterial color="#d9c8b2" roughness={0.9} />
      </mesh>
      {Array.from({ length: 13 }).flatMap((_, row) => Array.from({ length: 15 }).map((__, col) => (
        <mesh key={`tile-${row}-${col}`} position={[-6.5 + col * 0.92, -0.455, -5.5 + row * 0.92]} receiveShadow>
          <boxGeometry args={[0.88, 0.025, 0.88]} />
          <meshStandardMaterial color={(row + col) % 2 ? '#f3eadb' : '#e9ddca'} roughness={0.92} />
        </mesh>
      )))}
      {/* Warm cream and dusty-rose walls with a green produce border. */}
      <mesh position={[0, 2.0, -6.25]} castShadow receiveShadow><boxGeometry args={[14.2, 5.1, 0.28]} /><meshStandardMaterial color="#f1ddd1" roughness={0.9} /></mesh>
      <mesh position={[-7.05, 1.9, -0.1]} castShadow receiveShadow><boxGeometry args={[0.25, 4.8, 12.3]} /><meshStandardMaterial color="#f5e9dc" roughness={0.9} /></mesh>
      <mesh position={[7.05, 1.9, -0.1]} castShadow receiveShadow><boxGeometry args={[0.25, 4.8, 12.3]} /><meshStandardMaterial color="#f5e9dc" roughness={0.9} /></mesh>
      <mesh position={[0, 0.72, -6.06]}><boxGeometry args={[14.0, 0.72, 0.12]} /><meshStandardMaterial color="#91b96d" roughness={0.92} /></mesh>
      {Array.from({ length: 34 }).map((_, index) => (
        <mesh key={`grass-back-${index}`} position={[-6.8 + index * 0.41, 1.06 + (index % 3) * 0.035, -5.98]} rotation={[0, 0, (index % 2 ? 1 : -1) * 0.18]}>
          <coneGeometry args={[0.12, 0.42, 3]} /><meshStandardMaterial color={index % 2 ? '#77a85d' : '#9bc476'} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 6.92, 0.72, -0.05]}><boxGeometry args={[0.1, 0.72, 12.0]} /><meshStandardMaterial color="#91b96d" /></mesh>
      ))}
      <StoreTitleSign />

      {/* Back-wall timber shelves and market posters like the produce-shop reference. */}
      <ProduceWallRack position={[0, -0.45, -5.82]} />
      <MarketBackShelf position={[4.55, -0.45, -5.42]} />
      <MarketPoster position={[-5.35, 1.0, -6.02]} accent="#6caa62" title="SALE" />
      <MarketPoster position={[-2.95, 1.0, -6.02]} accent="#e7a14a" title="FRESH" />
      <MarketPoster position={[2.95, 1.0, -6.02]} accent="#6caa62" title="SALE" />
      <MarketPoster position={[5.35, 1.0, -6.02]} accent="#e7a14a" title="FRESH" />

      {/* Ten wooden fruit crates arranged as two market-stall rows. */}
      {products.map((product, index) => (
        <ProductDisplay key={product.id} product={product} position={productPositions[index]} onSelect={onSelectProduct} pickedQty={pickedItems[product.id] ?? 0} rotationY={index < 5 ? 0 : Math.PI} scale={0.9} />
      ))}
      <MarketScale position={[-5.85, -0.45, -4.72]} />
      <MarketScale position={[5.85, -0.45, -4.72]} />
      <Plant position={[-6.3, -0.45, 4.8]} />
      <Plant position={[6.3, -0.45, 4.8]} />

      {/* Open central aisle leads shoppers to the cashier. */}
      <mesh position={[0, -0.435, 5.98]}><boxGeometry args={[2.65, 0.02, 0.13]} /><meshStandardMaterial color="#e5b965" /></mesh>
      <Html position={[0, 0.08, 5.82]} center distanceFactor={10}><div className="three-entrance-sign"><b>مَدْخَل</b><small>MASUK</small></div></Html>
      {[-1.8, 0, 1.8].map((x, index) => (
        <mesh key={index} position={[x, -0.435, 5.55]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.14, 0.3, 3]} /><meshBasicMaterial color="#fff0c9" /></mesh>
      ))}

      {/* Checkout station: POS monitor, conveyor, scanner, keypad and payment terminal. */}
      <CheckoutCounter position={[0, -0.45, 4.35]} total={checkoutTotal} scannedCount={scannedCount} scanCount={scanCount} cashierOpen={cashierOpen} />
      <CashierCharacter position={[0, -0.45, 3.2]} showInteraction={Boolean(activeCustomerId) && faceToFace} customerName={CUSTOMERS.find((c) => c.id === activeCustomerId)?.name ?? 'Pelanggan'} sellerDialogueArabic={sellerDialogueArabic} dialogueStep={customerDialogueStep} />
      <TrolleyParking position={[-5.7, -0.45, 4.35]} />
      <CustomersWalking activeCustomerId={activeCustomerId} queuedCustomerIds={queuedCustomerIds} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} pickedItemIds={Object.keys(pickedItems).filter((id) => (pickedItems[id] ?? 0) > 0)} cartItems={cartItems} onAutoPickProduct={onAutoPickProduct} buyerDialogueArabic={buyerDialogueArabic} faceToFace={faceToFace} />
      {/* Soft warm market lighting. */}
      {[-4.2, -1.4, 1.4, 4.2].map((x, index) => (
        <group key={index} position={[x, 4.35, -0.45]}>
          <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.025, 0.025, 0.4, 8]} /><meshStandardMaterial color="#b39b7e" /></mesh>
          <mesh position={[0, -0.12, 0]}><boxGeometry args={[1.25, 0.12, 0.55]} /><meshStandardMaterial color="#fff1d8" emissive="#ffe0ad" emissiveIntensity={0.28} /></mesh>
        </group>
      ))}
    </group>
  )
}

export default function GameScene({ products, layout = 'layout1', onSelectProduct, activeCustomerId, queuedCustomerIds = [], activeCustomerOrder = [], customerOrderReady = false, customerDialogueStep = 'greeting', checkoutTotal = 0, scannedCount = 0, scanCount = 0, cashierOpen = false, cartItems = [], pickedItems = {}, onAutoPickProduct, buyerDialogueArabic = "", sellerDialogueArabic = "", faceToFace = false }) {
  return (
    <Canvas
      fallback={<div className="scene-no-webgl">🍎 🍌 🍊<br />3D tidak tersedia pada browser ini. Gunakan daftar belanja di samping.</div>}
      shadows
      dpr={[1, 1.4]}
      camera={{ position: [15.2, 15.6, 19.2], fov: 37, near: 0.1, far: 110 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#f4e9dc')
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <color attach="background" args={['#f4e9dc']} />
      <fog attach="fog" args={['#f4e9dc', 27, 52]} />
      <ambientLight intensity={1.12} />
      <hemisphereLight args={['#fff3e3', '#82916d', 0.72]} />
      <directionalLight position={[7, 12, 7]} intensity={2.0} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-far={35} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <directionalLight position={[-7, 7, -3]} intensity={0.62} color="#ffe2cf" />
      <CameraDirector cashierOpen={cashierOpen} />
      <StoreEnvironment products={products} layout={layout} onSelectProduct={onSelectProduct} activeCustomerId={activeCustomerId} queuedCustomerIds={queuedCustomerIds} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} checkoutTotal={checkoutTotal} scannedCount={scannedCount} scanCount={scanCount} cashierOpen={cashierOpen} cartItems={cartItems} pickedItems={pickedItems} onAutoPickProduct={onAutoPickProduct} buyerDialogueArabic={buyerDialogueArabic} sellerDialogueArabic={sellerDialogueArabic} faceToFace={faceToFace} />
      <ContactShadows position={[0, -0.45, 0]} opacity={0.25} scale={18} blur={2.4} far={5} />
      <OrbitControls
        makeDefault
        target={[0, 0.62, -0.15]}
        enablePan={false}
        minDistance={14}
        maxDistance={27}
        minPolarAngle={0.72}
        maxPolarAngle={1.25}
        minAzimuthAngle={-0.95}
        maxAzimuthAngle={0.95}
        enableDamping
        enabled={!cashierOpen}
        dampingFactor={0.08}
      />
    </Canvas>
  )
}
