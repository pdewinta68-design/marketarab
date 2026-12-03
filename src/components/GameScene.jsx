import React, { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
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

function ProductDisplay({ product, position, onSelect, aisleSide = 1, rotationY = 0, scale = 1 }) {
  const offsets = [[-0.35, 0, -0.18], [0, 0.02, -0.22], [0.35, 0, -0.15], [-0.18, 0.03, 0.18], [0.2, 0.02, 0.2]]
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <RoundedBox args={[1.7, 0.42, 1.22]} radius={0.08} smoothness={3} position={[0, 0.32, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#b87945" roughness={0.75} />
      </RoundedBox>
      <RoundedBox args={[1.72, 0.16, 1.24]} radius={0.045} smoothness={3} position={[0, 0.58, 0]} castShadow>
        <meshStandardMaterial color="#d79a5d" roughness={0.68} />
      </RoundedBox>
      {offsets.map((offset, index) => (
        <FruitShape key={index} type={product.type} position={[offset[0], 0.92 + offset[1], offset[2]]} scale={product.type === 'watermelon' ? 0.9 : 0.78} />
      ))}
      <mesh position={[0, 0.78, 0]} onClick={(event) => { event.stopPropagation(); onSelect(product.id) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = 'auto' }}>
        <boxGeometry args={[1.65, 0.8, 1.15]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.32, aisleSide * 0.63]}>
        <boxGeometry args={[0.9, 0.2, 0.035]} />
        <meshStandardMaterial color="#f8e8c8" />
      </mesh>
      <mesh position={[0, 0.32, aisleSide * 0.655]}>
        <boxGeometry args={[0.7, 0.035, 0.012]} />
        <meshStandardMaterial color="#a56c3f" />
      </mesh>
      <Html position={[0, 0.34, aisleSide * 0.74]} center distanceFactor={8} transform={false} occlude={false}>
        <div className="three-fruit-label" dir="auto">
          <b lang="ar" dir="rtl">{product.arabic}</b>
          <small>{product.name}</small>
          <small className="three-fruit-price">Rp {product.price.toLocaleString('id-ID')}</small>
        </div>
      </Html>
    </group>
  )
}

// Shopper paths cover the full supermarket perimeter and central aisles.
const CUSTOMER_ROUTES = [
  [[-6.25, 5.25], [-6.25, -5.15], [6.2, -5.15], [6.2, 5.25]],
  [[6.2, 5.25], [6.2, -5.15], [-6.25, -5.15], [-6.25, 5.25]],
  [[-5.6, 5.25], [-5.6, 2.6], [-5.6, -5.15], [6.2, -5.15], [6.2, 5.25]],
  [[4.8, 5.25], [6.2, 5.25], [6.2, -5.15], [-6.25, -5.15], [-6.25, 5.25]],
]

// Interactive fruit stands are placed along the right-hand fresh-produce wall.
const FRUIT_SHELF_POINTS = {
  apple: [3.25, -3.45],
  banana: [3.25, -1.75],
  orange: [3.25, -0.05],
  strawberry: [3.25, 1.65],
  grape: [3.25, 3.15],
  watermelon: [4.8, -3.45],
  pineapple: [4.8, -1.75],
  mango: [4.8, -0.05],
  lemon: [4.8, 1.65],
  pear: [4.8, 3.15],
}
const AISLE_CENTER = 2.72
const CHECKOUT_POINT = [4.35, 5.62]
const SHOP_ENTRY = [0, 5.55]
const QUEUE_POSITIONS = [[2.55, 5.1], [0.9, 5.1], [-0.75, 5.1]]

function makeShoppingRoute(order = []) {
  const stops = [SHOP_ENTRY, [AISLE_CENTER, 4.75], [AISLE_CENTER, -4.45]]
  order.forEach((line) => {
    const target = FRUIT_SHELF_POINTS[line.id]
    if (!target) return
    if (target[0] > 4) {
      const bypassZ = target[1] + 0.72
      stops.push([AISLE_CENTER, bypassZ], [target[0], bypassZ], target, [target[0], bypassZ], [AISLE_CENTER, bypassZ])
    } else {
      stops.push([AISLE_CENTER, target[1]], target, [AISLE_CENTER, target[1]])
    }
  })
  stops.push([AISLE_CENTER, 4.75])
  return stops
}

function ShoppingTrolley({ profile }) {
  const metal = '#9aa9a0'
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

function Customer({ profile, route, active, queued, queueIndex = -1, index, order, checkoutReady, dialogueStep }) {
  const ref = useRef()
  const leftArm = useRef()
  const rightArm = useRef()
  const leftLeg = useRef()
  const rightLeg = useRef()
  const waypoint = useRef(0)
  const pauseRemaining = useRef(0)
  const pausedWaypoint = useRef(-1)
  const phase = index * 1.7
  const orderKey = order.map((line) => `${line.id}:${line.qty}`).join('|')
  const shoppingRoute = makeShoppingRoute(order)

  useEffect(() => {
    waypoint.current = 0
    pauseRemaining.current = 0
    pausedWaypoint.current = -1
  }, [active, queued, queueIndex, orderKey, checkoutReady])

  useFrame((state, delta) => {
    const group = ref.current
    if (!group) return

    const checkoutRoute = [[AISLE_CENTER, 4.75], [3.15, 5.25], CHECKOUT_POINT]
    const activeStops = checkoutReady ? checkoutRoute : shoppingRoute
    const waitingSpot = QUEUE_POSITIONS[Math.max(0, Math.min(QUEUE_POSITIONS.length - 1, queueIndex))]
    const routeStops = active ? activeStops : queued ? [waitingSpot] : route
    const lastIndex = Math.max(0, routeStops.length - 1)
    const currentIndex = Math.min(waypoint.current, lastIndex)
    const target = routeStops[currentIndex] ?? route[0]
    let dx = target[0] - group.position.x
    let dz = target[1] - group.position.z
    let distance = Math.sqrt(dx * dx + dz * dz)

    let waitingAtShelf = false
    if (distance < 0.18) {
      const isShelfStop = active && !checkoutReady && Object.values(FRUIT_SHELF_POINTS).some(([sx, sz]) => Math.hypot(sx - target[0], sz - target[1]) < 0.08)
      if (isShelfStop) {
        if (pausedWaypoint.current !== currentIndex) {
          pausedWaypoint.current = currentIndex
          pauseRemaining.current = 1.65
        }
        pauseRemaining.current = Math.max(0, pauseRemaining.current - delta)
        waitingAtShelf = pauseRemaining.current > 0
      }
      if (!waitingAtShelf) {
        if (active) {
          if (waypoint.current < lastIndex) waypoint.current += 1
        } else if (!queued) {
          waypoint.current = (waypoint.current + 1) % route.length
        }
      }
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
      const desiredRotation = Math.atan2(4.35 - group.position.x, 3.55 - group.position.z)
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, desiredRotation, 8, delta)
    }

    group.position.y = -0.46 + (walking ? Math.abs(Math.sin(time)) * 0.035 : 0)
    if (leftArm.current) leftArm.current.rotation.x = walking ? Math.sin(time) * 0.42 : 0.04
    if (rightArm.current) rightArm.current.rotation.x = walking ? -Math.sin(time) * 0.42 : -0.04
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
          <div className="three-customer-tag">
            <b>{profile.name}</b>
            <small dir="rtl" lang="ar">{active ? checkoutReady ? 'إِلَى الصُّنْدُوقِ' : dialogueStep === 'greeting' || dialogueStep === 'request' ? 'يَتَحَدَّثُ' : 'يَتَسَوَّقُ' : `الدَّوْرُ ${queueIndex + 1} · يَنْتَظِرُ`}</small>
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
      <ShoppingTrolley profile={profile} />
    </group>
  )
}

function CustomersWalking({ activeCustomerId, queuedCustomerIds = [], activeCustomerOrder, customerOrderReady, customerDialogueStep }) {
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
          />
        )
      })}
    </group>
  )
}

function CashierCharacter({ position = [4.35, -0.45, 3.55], showInteraction = false, customerName = "Pelanggan" }) {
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
      <group position={[-0.27, 1.25, 0]} rotation={[0, 0, -0.38]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.36, 4, 8]} />
          <meshStandardMaterial color="#d99b70" />
        </mesh>
      </group>
      <group position={[0.27, 1.25, 0]} rotation={[0, 0, 0.38]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.36, 4, 8]} />
          <meshStandardMaterial color="#d99b70" />
        </mesh>
      </group>
      <Html position={[0, 2.22, 0]} center distanceFactor={10}>
        <div className="three-cashier-tag"><b>الْبَائِع</b><small>PENJUAL</small></div>
      </Html>
      {showInteraction && (
        <Html position={[0, 2.62, 0.35]} center distanceFactor={11}>
          <div className="three-customer-tag">
            <b>Face to face</b>
            <small>{customerName} · حِوَارُ الدَّفْعِ</small>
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

function CheckoutCounter({ position = [4.35, -0.45, 4.55] }) {
  return (
    <group position={position}>
      <RoundedBox args={[2.65, 0.82, 1.25]} radius={0.09} smoothness={4} position={[0, 0.45, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#d9e2e8" roughness={0.68} />
      </RoundedBox>
      <RoundedBox args={[2.72, 0.14, 1.31]} radius={0.06} smoothness={4} position={[0, 0.9, 0]} castShadow>
        <meshStandardMaterial color="#f3f5f1" roughness={0.42} />
      </RoundedBox>
      <RoundedBox args={[2.68, 0.13, 0.06]} radius={0.025} smoothness={3} position={[0, 0.73, 0.63]}>
        <meshStandardMaterial color="#d94d48" roughness={0.45} />
      </RoundedBox>
      {/* Black conveyor belt */}
      <RoundedBox args={[1.15, 0.055, 0.83]} radius={0.035} smoothness={3} position={[0.62, 1.0, 0.02]}>
        <meshStandardMaterial color="#30383b" roughness={0.78} />
      </RoundedBox>
      {/* POS monitor */}
      <group position={[-0.72, 1.0, -0.12]}>
        <mesh position={[0, 0.42, 0]} rotation={[-0.16, 0, 0]} castShadow>
          <boxGeometry args={[0.76, 0.55, 0.09]} />
          <meshStandardMaterial color="#303c43" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.42, 0.052]} rotation={[-0.16, 0, 0]}>
          <planeGeometry args={[0.64, 0.42]} />
          <meshBasicMaterial color="#182b35" />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.08, 0.28, 0.08]} />
          <meshStandardMaterial color="#77858a" metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.03, 0]}>
          <boxGeometry args={[0.46, 0.07, 0.3]} />
          <meshStandardMaterial color="#536168" />
        </mesh>
      </group>
      {/* Scanner and payment terminal */}
      <RoundedBox args={[0.34, 0.09, 0.26]} radius={0.035} smoothness={3} position={[-0.13, 1.0, 0.42]}>
        <meshStandardMaterial color="#26343a" />
      </RoundedBox>
      <group position={[-0.18, 1.0, -0.42]} rotation={[-0.2, 0, 0]}>
        <RoundedBox args={[0.28, 0.08, 0.4]} radius={0.035} smoothness={3}>
          <meshStandardMaterial color="#394a53" />
        </RoundedBox>
        <mesh position={[0, 0.052, 0]}>
          <planeGeometry args={[0.2, 0.28]} />
          <meshBasicMaterial color="#71b9a0" />
        </mesh>
      </group>
      <mesh position={[0.55, 1.08, -0.48]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[0.35, 0.04, 0.26]} />
        <meshStandardMaterial color="#f4c34e" />
      </mesh>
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
      <mesh position={[0, 1.55, -0.18]} castShadow><boxGeometry args={[4.45, 3.0, 0.18]} /><meshStandardMaterial color="#d8e4e8" /></mesh>
      {[-1.95, -0.98, 0, 0.98, 1.95].map((x, i) => (
        <mesh key={i} position={[x, 1.55, -0.06]}><boxGeometry args={[0.045, 2.9, 0.06]} /><meshStandardMaterial color="#9ab1ba" /></mesh>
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
      <mesh position={[0, 3.18, 0.22]}><boxGeometry args={[4.6, 0.12, 0.98]} /><meshStandardMaterial color="#3b7896" /></mesh>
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

function StoreEnvironment({ products, onSelectProduct, activeCustomerId, queuedCustomerIds = [], activeCustomerOrder, customerOrderReady, customerDialogueStep, layout = 'layout1' }) {
  const rowZ = [-3.45, -1.75, -0.05, 1.65, 3.15]
  const productPositions = products.map((product, index) => {
    const column = index < 5 ? 0 : 1
    const row = index % 5
    return [column === 0 ? 4.05 : 5.42, -0.45, rowZ[row]]
  })

  // Layout 1 mirrors the reference's long parallel gondolas. Layout 2 uses crosswise island shelving.
  const layoutOneShelves = [
    { position: [-3.35, -0.45, -0.62], rotationY: 0, length: 5.65 },
    { position: [-1.28, -0.45, -0.62], rotationY: 0, length: 5.65 },
    { position: [0.79, -0.45, -0.62], rotationY: 0, length: 5.65 },
  ]
  const layoutTwoShelves = [
    { position: [-1.75, -0.45, -2.25], rotationY: Math.PI / 2, length: 5.65 },
    { position: [-1.75, -0.45, 0.55], rotationY: Math.PI / 2, length: 5.65 },
  ]
  const shelves = layout === 'layout2' ? layoutTwoShelves : layoutOneShelves

  return (
    <group>
      {/* Full-size supermarket floor with warm timber planks. */}
      <mesh position={[0, -0.58, 0]} receiveShadow>
        <boxGeometry args={[14.2, 0.24, 12.5]} />
        <meshStandardMaterial color="#dca15e" roughness={0.86} />
      </mesh>
      {Array.from({ length: 25 }).map((_, index) => (
        <mesh key={index} position={[0, -0.448, -6.0 + index * 0.5]}>
          <boxGeometry args={[14.05, 0.009, 0.018]} /><meshStandardMaterial color="#b97e43" transparent opacity={0.42} />
        </mesh>
      ))}
      {Array.from({ length: 15 }).map((_, index) => (
        <mesh key={`seam-${index}`} position={[-6.8 + index * 0.97, -0.447, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[12.3, 0.008, 0.012]} /><meshStandardMaterial color="#f4c889" transparent opacity={0.34} />
        </mesh>
      ))}
      {/* Blue supermarket walls; front remains open for the camera. */}
      <mesh position={[0, 2.0, -6.25]} castShadow receiveShadow><boxGeometry args={[14.2, 5.1, 0.28]} /><meshStandardMaterial color="#3197d5" roughness={0.88} /></mesh>
      <mesh position={[-7.05, 1.9, -0.1]} castShadow receiveShadow><boxGeometry args={[0.25, 4.8, 12.3]} /><meshStandardMaterial color="#3ba4e2" roughness={0.9} /></mesh>
      <mesh position={[7.05, 1.9, -0.1]} castShadow receiveShadow><boxGeometry args={[0.25, 4.8, 12.3]} /><meshStandardMaterial color="#3ba4e2" roughness={0.9} /></mesh>
      <mesh position={[0, 4.55, -6.08]}><boxGeometry args={[13.7, 0.18, 0.32]} /><meshStandardMaterial color="#1f6fa9" /></mesh>
      <StoreTitleSign />

      {/* Storage room at the rear-left, as in the simulator reference. */}
      <StorageRoom position={[-5.55, -0.45, -5.95]} />

      {/* Long bank of glass-door refrigerators across the back wall. */}
      <WallCooler position={[-3.55, -0.45, -5.48]} />
      <WallCooler position={[-1.25, -0.45, -5.48]} />
      <WallCooler position={[1.05, -0.45, -5.48]} />
      <ProduceWallRack position={[4.35, -0.45, -5.55]} />

      {/* Frozen-food chest islands on the left side. */}
      <FreezerDisplay position={[-5.82, -0.45, -3.42]} />
      <FreezerDisplay position={[-5.82, -0.45, -1.45]} />
      <FreezerDisplay position={[-5.82, -0.45, 0.52]} />
      <FreezerDisplay position={[-5.82, -0.45, 2.49]} />
      <AisleHeader position={[-5.75, 2.15, -4.5]} title="FROZEN" arabic="مُجَمَّدَاتٌ" color="#277eaf" />

      {/* Three fully stocked center gondolas, switchable between two layouts. */}
      {shelves.map((shelf, index) => (
        <GroceryGondola key={`${layout}-${index}`} position={shelf.position} rotationY={shelf.rotationY} length={shelf.length} accent={index === 1 ? '#e7a43d' : '#287eaf'} />
      ))}
      <AisleHeader position={[-3.35, 2.0, -3.65]} title="SNACKS" arabic="وَجَبَاتٌ خَفِيفَةٌ" />
      <AisleHeader position={[-1.28, 2.0, -3.65]} title="DRINKS" arabic="مَشْرُوبَاتٌ" />
      <AisleHeader position={[0.79, 2.0, -3.65]} title="GROCERY" arabic="مَوَادُّ غِذَائِيَّةٌ" />

      {/* Fresh-fruit interactive bins with Arabic labels on the right produce aisle. */}
      {products.map((product, index) => (
        <ProductDisplay key={product.id} product={product} position={productPositions[index]} onSelect={onSelectProduct} rotationY={Math.PI / 2} aisleSide={-1} scale={0.68} />
      ))}
      <AisleHeader position={[5.92, 2.05, -4.35]} title="FRESH FRUIT" arabic="فَوَاكِهُ طَازَجَةٌ" color="#32844d" />

      {/* Checkout lane at the front-right with POS, scanner and conveyor belt. */}
      <CheckoutCounter position={[4.35, -0.45, 4.55]} />
      <CashierCharacter position={[4.35, -0.45, 3.55]} showInteraction={Boolean(activeCustomerId) && ['price', 'payment'].includes(customerDialogueStep)} customerName={CUSTOMERS.find((c) => c.id === activeCustomerId)?.name ?? 'Pelanggan'} />
      {[-0.48, 0.48].map((x, index) => (
        <group key={index} position={[2.45 + x, -0.45, 5.15]}>
          <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.045, 0.045, 0.84, 10]} /><meshStandardMaterial color="#d6dfe3" metalness={0.5} /></mesh>
          <mesh position={[0, 0.86, 0]}><sphereGeometry args={[0.12, 12, 10]} /><meshStandardMaterial color="#e8bd56" /></mesh>
        </group>
      ))}
      <TrolleyParking position={[-5.55, -0.45, 4.6]} />
      <CustomersWalking activeCustomerId={activeCustomerId} queuedCustomerIds={queuedCustomerIds} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} />

      {/* Entrance and floor markings. */}
      <mesh position={[0, -0.435, 5.98]}><boxGeometry args={[2.65, 0.02, 0.13]} /><meshStandardMaterial color="#f5d48a" /></mesh>
      <Html position={[0, 0.08, 5.82]} center distanceFactor={10}><div className="three-entrance-sign"><b>مَدْخَل</b><small>MASUK</small></div></Html>
      {[-1.8, 0, 1.8].map((x, index) => (
        <mesh key={index} position={[x, -0.435, 5.55]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.14, 0.3, 3]} /><meshBasicMaterial color="#fff0c9" /></mesh>
      ))}
      <Plant position={[-6.35, -0.45, -5.2]} />
      <Plant position={[6.35, -0.45, -5.2]} />

      {/* Overhead supermarket lights and ceiling beams. */}
      {[-4.2, -1.4, 1.4, 4.2].map((x, index) => (
        <group key={index} position={[x, 4.35, -0.45]}>
          <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.025, 0.025, 0.4, 8]} /><meshStandardMaterial color="#8798a1" /></mesh>
          <mesh position={[0, -0.12, 0]}><boxGeometry args={[1.25, 0.12, 0.55]} /><meshStandardMaterial color="#fff2cf" emissive="#ffe4a2" emissiveIntensity={0.38} /></mesh>
        </group>
      ))}
    </group>
  )
}

export default function GameScene({ products, layout = 'layout1', onSelectProduct, activeCustomerId, queuedCustomerIds = [], activeCustomerOrder = [], customerOrderReady = false, customerDialogueStep = 'greeting' }) {
  return (
    <Canvas
      fallback={<div className="scene-no-webgl">🍎 🍌 🍊<br />3D tidak tersedia pada browser ini. Gunakan daftar belanja di samping.</div>}
      shadows
      dpr={[1, 1.4]}
      camera={{ position: [15.2, 15.6, 19.2], fov: 37, near: 0.1, far: 110 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#78c8f2')
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <color attach="background" args={['#78c8f2']} />
      <fog attach="fog" args={['#78c8f2', 27, 52]} />
      <ambientLight intensity={1.05} />
      <hemisphereLight args={['#fff4df', '#7b9278', 0.72]} />
      <directionalLight position={[7, 12, 7]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-far={35} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <directionalLight position={[-7, 7, -3]} intensity={0.65} color="#c7e9ff" />
      <StoreEnvironment products={products} layout={layout} onSelectProduct={onSelectProduct} activeCustomerId={activeCustomerId} queuedCustomerIds={queuedCustomerIds} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} />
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
        dampingFactor={0.08}
      />
    </Canvas>
  )
}
