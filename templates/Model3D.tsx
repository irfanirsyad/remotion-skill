import React, {useMemo} from 'react';
import {useGLTF} from '@react-three/drei';
import {staticFile} from 'remotion';
import * as THREE from 'three';

/**
 * Loader model 3D HD (.glb/.gltf) deterministik untuk Remotion + React Three Fiber.
 * - Memuat file lokal dari folder `public/` via `staticFile()`
 * - Meng-clone scene dengan `useMemo` agar aman dipakai ulang di beberapa instance/scene
 * - Auto-center dan auto-scale ke `targetSize` agar model tidak hilang di luar kamera
 * - Tidak memakai `useFrame`: semua posisi/rotasi/skala harus dihitung dari `frame` di parent.
 *
 * Paket yang dibutuhkan: `@remotion/three`, `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`.
 */

type Vec3 = [number, number, number];

type Props = {
  /** Path relatif terhadap folder `public/`, mis. 'assets/models/jet-engine.glb' */
  src: string;
  position?: Vec3;
  rotation?: Vec3;
  scale?: number | Vec3;
  /** Jika true, pusatkan bounding box ke (0,0,0) dan skalakan sisi terpanjang ke `targetSize` */
  autoNormalize?: boolean;
  /** Ukuran target sisi terpanjang dalam satuan unit Three.js (default 2.5) */
  targetSize?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
};

export const Model3D: React.FC<Props> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  autoNormalize = true,
  targetSize = 2.5,
  castShadow = true,
  receiveShadow = true,
}) => {
  const url = staticFile(src);
  const {scene} = useGLTF(url);

  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = receiveShadow;
      }
    });

    if (autoNormalize) {
      const box = new THREE.Box3().setFromObject(clone);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
      const factor = targetSize / maxDim;

      clone.position.set(-center.x * factor, -center.y * factor, -center.z * factor);
      clone.scale.setScalar(factor);
    }

    return clone;
  }, [scene, autoNormalize, targetSize, castShadow, receiveShadow]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={normalizedScene} />
    </group>
  );
};

/** Panggil di level modul untuk preload model sebelum frame pertama dirender. */
export const preloadModel3D = (src: string) => {
  useGLTF.preload(staticFile(src));
};

/* Contoh pemakaian (deterministik berbasis frame):

import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {Model3D, preloadModel3D} from './Model3D';

preloadModel3D('assets/models/jet-engine.glb');

const SceneJet: React.FC = () => {
  const frame = useCurrentFrame();
  const rotY = interpolate(frame, [0, 90], [0, Math.PI * 0.6], {
    easing: Easing.bezier(0.45, 0, 0.15, 1),
    extrapolateRight: 'clamp',
  });

  return (
    <Model3D
      src="assets/models/jet-engine.glb"
      position={[0, 0.2, 0]}
      rotation={[0.15, rotY, 0]}
      targetSize={3}
    />
  );
};
*/
