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

function ProductDisplay({ product, position, onSelect, aisleSide = 1 }) {
  const offsets = [[-0.35, 0, -0.18], [0, 0.02, -0.22], [0.35, 0, -0.15], [-0.18, 0.03, 0.18], [0.2, 0.02, 0.2]]
  return (
    <group position={position}>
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

// Customers circulate around the perimeter and enter the produce aisles through the front-right lane.
const CUSTOMER_ROUTES = [
  [[-5.55, 4.55], [-5.55, -3.55], [5.55, -3.55], [5.55, 4.55]],
  [[5.55, 4.55], [5.55, -3.55], [-5.55, -3.55], [-5.55, 4.55]],
  [[-3.8, 4.55], [-5.55, 3.0], [-5.55, -3.2], [5.55, -3.2], [5.55, 4.55], [3.8, 4.55]],
  [[3.8, 4.55], [5.55, 4.55], [5.55, -3.2], [-5.55, -3.2], [-5.55, 4.55], [-3.8, 4.55]],
]

// Each fruit stand has a clear approach point from the central aisle.
const FRUIT_SHELF_POINTS = {
  apple: [-4.55, -1.18],
  banana: [-2.275, -1.18],
  orange: [0, -1.18],
  strawberry: [2.275, -1.18],
  grape: [4.55, -1.18],
  watermelon: [-4.55, 0.08],
  pineapple: [-2.275, 0.08],
  mango: [0, 0.08],
  lemon: [2.275, 0.08],
  pear: [4.55, 0.08],
}
const AISLE_CENTER = -0.55
const CHECKOUT_POINT = [4.15, 4.35]
const SHOP_ENTRY = [0, 4.55]

function makeShoppingRoute(order = []) {
  const stops = [SHOP_ENTRY, [5.55, 4.55], [5.55, AISLE_CENTER]]
  order.forEach((line) => {
    const target = FRUIT_SHELF_POINTS[line.id]
    if (!target) return
    // Walk from the aisle into the correct side of the shelf, pause, then return to the aisle.
    stops.push([target[0], AISLE_CENTER], target, [target[0], AISLE_CENTER])
  })
  stops.push([5.25, AISLE_CENTER])
  return stops
}

function ShoppingTrolley({ profile }) {
  const metal = '#9aa9a0'
  return (
    <group position={[0, 0, -0.72]} rotation={[0, -0.12, 0]}>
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
    <group position={[-0.43, 0.72, 0.18]} rotation={[0.08, 0.1, -0.12]}>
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

function Customer({ profile, route, active, index, order, checkoutReady, dialogueStep }) {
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
  }, [active, orderKey, checkoutReady])

  useFrame((state, delta) => {
    const group = ref.current
    if (!group) return

    const checkoutRoute = [[5.55, AISLE_CENTER], [5.55, 4.55], [4.15, 4.55], CHECKOUT_POINT]
    const activeStops = checkoutReady ? checkoutRoute : shoppingRoute
    const routeStops = active ? activeStops : route
    const lastIndex = Math.max(0, routeStops.length - 1)
    const currentIndex = Math.min(waypoint.current, lastIndex)
    const target = routeStops[currentIndex] ?? route[0]
    let dx = target[0] - group.position.x
    let dz = target[1] - group.position.z
    let distance = Math.sqrt(dx * dx + dz * dz)

    let waitingAtShelf = false
    if (distance < 0.18) {
      const isShelfStop = active && !checkoutReady && currentIndex >= 4 && (currentIndex - 4) % 3 === 0
      if (isShelfStop) {
        if (pausedWaypoint.current !== currentIndex) {
          pausedWaypoint.current = currentIndex
          pauseRemaining.current = 0.85
        }
        pauseRemaining.current = Math.max(0, pauseRemaining.current - delta)
        waitingAtShelf = pauseRemaining.current > 0
      }
      if (!waitingAtShelf) {
        if (active) {
          if (waypoint.current < lastIndex) waypoint.current += 1
        } else {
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
      {active && (
        <Html position={[0, 2.15, 0]} center distanceFactor={9} occlude={false}>
          <div className="three-customer-tag">
            <b>{profile.name}</b>
            <small dir="rtl" lang="ar">{checkoutReady ? 'إِلَى الصُّنْدُوقِ' : dialogueStep === 'greeting' || dialogueStep === 'request' ? 'يَتَحَدَّثُ' : 'يَتَسَوَّقُ'}</small>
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

function CustomersWalking({ activeCustomerId, activeCustomerOrder, customerOrderReady, customerDialogueStep }) {
  return (
    <group>
      {CUSTOMERS.map((profile, index) => (
        <Customer
          key={profile.id}
          profile={profile}
          route={CUSTOMER_ROUTES[index]}
          index={index}
          active={activeCustomerId === profile.id}
          order={activeCustomerId === profile.id ? activeCustomerOrder : []}
          checkoutReady={activeCustomerId === profile.id && customerOrderReady}
          dialogueStep={customerDialogueStep}
        />
      ))}
    </group>
  )
}

function CashierCharacter() {
  return (
    <group position={[4.05, -0.45, 2.55]}>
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
    </group>
  )
}

function FreezerDisplay({ position }) {
  const packageColors = ['#e96a58', '#e7b64b', '#69a8c9', '#79ad73', '#d77c9b', '#e7a05b']
  return (
    <group position={position}>
      <RoundedBox args={[1.55, 0.72, 1.12]} radius={0.1} smoothness={4} position={[0, 0.28, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#dce8e8" roughness={0.42} metalness={0.08} />
      </RoundedBox>
      <RoundedBox args={[1.48, 0.1, 1.04]} radius={0.07} smoothness={4} position={[0, 0.68, 0]} castShadow>
        <meshStandardMaterial color="#b9dce5" transparent opacity={0.72} roughness={0.2} metalness={0.12} />
      </RoundedBox>
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.22, 0.025, 0.82]} />
        <meshStandardMaterial color="#e9f5f4" emissive="#d8f0ed" emissiveIntensity={0.12} />
      </mesh>
      {packageColors.map((color, index) => (
        <RoundedBox key={index} args={[0.24, 0.22, 0.22]} radius={0.025} smoothness={2} position={[-0.48 + (index % 3) * 0.48, 0.48, -0.22 + Math.floor(index / 3) * 0.42]} castShadow>
          <meshStandardMaterial color={color} roughness={0.48} />
        </RoundedBox>
      ))}
      <mesh position={[0, -0.1, 0.58]}>
        <boxGeometry args={[1.25, 0.12, 0.035]} />
        <meshStandardMaterial color="#7d9b9d" />
      </mesh>
    </group>
  )
}

function CheckoutCounter() {
  return (
    <group position={[4.05, -0.45, 3.48]}>
      <RoundedBox args={[2.5, 0.78, 1.15]} radius={0.08} smoothness={4} position={[0, 0.45, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#e8b985" roughness={0.72} />
      </RoundedBox>
      <RoundedBox args={[2.62, 0.13, 1.24]} radius={0.06} smoothness={4} position={[0, 0.88, 0]} castShadow>
        <meshStandardMaterial color="#fff0d8" roughness={0.48} />
      </RoundedBox>
      <RoundedBox args={[0.65, 0.18, 0.5]} radius={0.04} smoothness={3} position={[-0.42, 1.08, -0.1]} castShadow>
        <meshStandardMaterial color="#385a4c" />
      </RoundedBox>
      <mesh position={[-0.42, 1.18, -0.1]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.52, 0.015, 0.34]} />
        <meshStandardMaterial color="#a5d9b0" emissive="#4c8d69" emissiveIntensity={0.15} />
      </mesh>
      <RoundedBox args={[0.36, 0.1, 0.34]} radius={0.04} smoothness={3} position={[0.5, 1.02, 0.1]} castShadow>
        <meshStandardMaterial color="#f1c75a" />
      </RoundedBox>
      <mesh position={[0.5, 1.08, 0.1]}>
        <boxGeometry args={[0.24, 0.015, 0.23]} />
        <meshStandardMaterial color="#4e6658" />
      </mesh>
      <RoundedBox args={[0.45, 0.24, 0.4]} radius={0.04} smoothness={3} position={[0.9, 0.98, -0.22]} castShadow>
        <meshStandardMaterial color="#d95b4f" />
      </RoundedBox>
    </group>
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

function StoreEnvironment({ products, onSelectProduct, activeCustomerId, activeCustomerOrder, customerOrderReady, customerDialogueStep }) {
  const positions = [
    [-4.55, -0.45, -2.05], [-2.275, -0.45, -2.05], [0, -0.45, -2.05], [2.275, -0.45, -2.05], [4.55, -0.45, -2.05],
    [-4.55, -0.45, 1.0], [-2.275, -0.45, 1.0], [0, -0.45, 1.0], [2.275, -0.45, 1.0], [4.55, -0.45, 1.0],
  ]
  return (
    <group>
      {/* Floor and room shell */}
      <mesh position={[0, -0.58, 0]} receiveShadow>
        <boxGeometry args={[12.2, 0.22, 10.2]} />
        <meshStandardMaterial color="#e8dfc9" roughness={0.92} />
      </mesh>
      <gridHelper args={[12, 12, '#d5cbb7', '#d5cbb7']} position={[0, -0.455, 0]} />
      {/* Clear walking lanes between the two produce aisles and around the store perimeter. */}
      <RoundedBox args={[10.9, 0.025, 1.55]} radius={0.08} smoothness={3} position={[0, -0.452, -0.55]} receiveShadow>
        <meshStandardMaterial color="#f5eedf" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[10.9, 0.022, 0.72]} radius={0.06} smoothness={3} position={[0, -0.454, 2.72]} receiveShadow>
        <meshStandardMaterial color="#f1e8d5" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[10.9, 0.022, 0.55]} radius={0.06} smoothness={3} position={[0, -0.454, -3.55]} receiveShadow>
        <meshStandardMaterial color="#f1e8d5" roughness={0.95} />
      </RoundedBox>
      <mesh position={[0, -0.435, 4.78]}>
        <boxGeometry args={[2.2, 0.018, 0.12]} />
        <meshStandardMaterial color="#d4b67f" />
      </mesh>
      <Html position={[0, 0.08, 4.75]} center distanceFactor={10}>
        <div className="three-entrance-sign"><b>مَدْخَل</b><small>MASUK</small></div>
      </Html>
      <mesh position={[0, 1.55, -5.05]} castShadow receiveShadow>
        <boxGeometry args={[12.2, 4.2, 0.25]} />
        <meshStandardMaterial color="#f5e8d0" roughness={0.9} />
      </mesh>
      <mesh position={[-6.02, 1.3, -1.4]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 3.7, 7.5]} />
        <meshStandardMaterial color="#d7e9d7" roughness={0.9} />
      </mesh>
      <mesh position={[6.02, 1.3, -1.4]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 3.7, 7.5]} />
        <meshStandardMaterial color="#d7e9d7" roughness={0.9} />
      </mesh>
      {/* Back wall sign */}
      <RoundedBox args={[4.2, 0.82, 0.22]} radius={0.13} smoothness={5} position={[0, 3.12, -4.82]} castShadow>
        <meshStandardMaterial color="#286b4e" roughness={0.52} />
      </RoundedBox>
      <RoundedBox args={[3.82, 0.53, 0.08]} radius={0.08} smoothness={4} position={[0, 3.12, -4.68]}>
        <meshStandardMaterial color="#f6d878" roughness={0.6} />
      </RoundedBox>
      {/* Wall shelves */}
      {[0.75, 1.65, 2.55].map((y, i) => (
        <group key={i} position={[0, y, -4.62]}>
          <RoundedBox args={[9.8, 0.14, 0.55]} radius={0.04} smoothness={3} castShadow>
            <meshStandardMaterial color="#b97e4b" roughness={0.75} />
          </RoundedBox>
          {[-4.2, -2.1, 0, 2.1, 4.2].map((x, j) => (
            <mesh key={j} position={[x, 0.24, 0]} castShadow>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshStandardMaterial color={['#e76b50', '#e6b943', '#6fa96d', '#d86b78', '#d98b40'][(i + j) % 5]} roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Front canopy */}
      <mesh position={[0, 3.05, 3.95]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[11.9, 0.18, 1.5]} />
        <meshStandardMaterial color="#fff0d7" roughness={0.6} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-5.45 + i * 0.99, 2.84, 4.15]} rotation={[0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.28, 1.48]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#e85e50' : '#fff0d7'} roughness={0.65} />
        </mesh>
      ))}
      {/* Two long parallel produce rows, with a central aisle for carts and shoppers. */}
      <RoundedBox args={[10.75, 0.12, 1.48]} radius={0.08} smoothness={3} position={[0, -0.42, -2.05]} castShadow>
        <meshStandardMaterial color="#d8b083" roughness={0.78} />
      </RoundedBox>
      <RoundedBox args={[10.75, 0.12, 1.48]} radius={0.08} smoothness={3} position={[0, -0.42, 1.0]} castShadow>
        <meshStandardMaterial color="#d8b083" roughness={0.78} />
      </RoundedBox>
      {products.map((product, index) => (
        <ProductDisplay key={product.id} product={product} position={positions[index]} onSelect={onSelectProduct} aisleSide={index < 5 ? 1 : -1} />
      ))}
      {/* Chilled display freezers inspired by the supermarket reference image. */}
      <FreezerDisplay position={[-4.55, -0.45, 3.05]} />
      <FreezerDisplay position={[-2.75, -0.45, 3.05]} />
      <CheckoutCounter />
      <CashierCharacter />
      <CustomersWalking activeCustomerId={activeCustomerId} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} />
      <Plant position={[-5.35, -0.45, -3.8]} />
      <Plant position={[5.25, -0.45, -3.8]} />
      {/* Warm pendant lights */}
      {[-3.4, 0, 3.4].map((x, i) => (
        <group key={i} position={[x, 3.9, -0.7]}>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.45, 8]} />
            <meshStandardMaterial color="#9c8d73" />
          </mesh>
          <mesh position={[0, -0.12, 0]}>
            <sphereGeometry args={[0.2, 16, 12]} />
            <meshStandardMaterial color="#ffe5a1" emissive="#ffc75e" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function GameScene({ products, onSelectProduct, activeCustomerId, activeCustomerOrder = [], customerOrderReady = false, customerDialogueStep = 'greeting' }) {
  return (
    <Canvas
      fallback={<div className="scene-no-webgl">🍎 🍌 🍊<br />3D tidak tersedia pada browser ini. Gunakan daftar belanja di samping.</div>}
      shadows
      dpr={[1, 1.4]}
      camera={{ position: [11.5, 10.5, 15.2], fov: 39, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#dcebe0')
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <color attach="background" args={['#dcebe0']} />
      <fog attach="fog" args={['#dcebe0', 18, 34]} />
      <ambientLight intensity={1.05} />
      <hemisphereLight args={['#fff4df', '#7b9278', 0.72]} />
      <directionalLight position={[7, 12, 7]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-far={35} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <directionalLight position={[-7, 7, -3]} intensity={0.65} color="#c7e9ff" />
      <StoreEnvironment products={products} onSelectProduct={onSelectProduct} activeCustomerId={activeCustomerId} activeCustomerOrder={activeCustomerOrder} customerOrderReady={customerOrderReady} customerDialogueStep={customerDialogueStep} />
      <ContactShadows position={[0, -0.45, 0]} opacity={0.25} scale={18} blur={2.4} far={5} />
      <OrbitControls
        makeDefault
        target={[0, 0.62, 0.15]}
        enablePan={false}
        minDistance={11}
        maxDistance={19}
        minPolarAngle={0.72}
        maxPolarAngle={1.25}
        minAzimuthAngle={-0.72}
        maxAzimuthAngle={0.72}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  )
}
