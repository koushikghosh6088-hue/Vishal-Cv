import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import { inSphere } from 'maath/random';
import * as THREE from 'three';

const Audit3DObject: React.FC = () => {
  const ref = useRef<THREE.Points>(null!);
  const sphere = useMemo(() => inSphere(new Float32Array(5001), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Points ref={ref} positions={sphere} stride={3} frustumCulled rotation={[0, 0, Math.PI / 4]}>
            <PointMaterial
            transparent
            color="#1fb3a8"
            size={0.005}
            sizeAttenuation={true}
            depthWrite={false}
            />
        </Points>
    </Float>
  );
};

export default Audit3DObject;
