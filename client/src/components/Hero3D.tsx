import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { useRef } from 'react';

function FloatingCube() {
  const ref = useRef<Mesh>(null);
  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4;
      ref.current.rotation.x += delta * 0.2;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#0b8f65" metalness={0.5} roughness={0.2} />
    </mesh>
  );
}

export function Hero3D() {
  return (
    <div className="h-72 w-full rounded-3xl overflow-hidden border border-emerald-300/20 shadow-glow">
      <Canvas>
        <ambientLight intensity={1.2} />
        <pointLight position={[10, 10, 10]} />
        <FloatingCube />
      </Canvas>
    </div>
  );
}
