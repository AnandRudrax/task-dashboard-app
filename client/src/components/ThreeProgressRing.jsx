import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeProgressRing = ({ progress = 65 }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const width = mountRef.current.clientWidth;
    const height = 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    const ringGeometry = new THREE.TorusGeometry(1, 0.14, 30, 100, Math.PI * 2 * (progress / 100));
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0x635bff, emissive: 0x2a237a, metalness: 0.6, roughness: 0.2 });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    scene.add(ring);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const point = new THREE.PointLight(0xffffff, 1.2);
    point.position.set(2, 2, 3);
    scene.add(ambient, point);

    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      ring.rotation.x += 0.004;
      ring.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
    };
  }, [progress]);

  return <div ref={mountRef} className="w-full" />;
};

export default ThreeProgressRing;
