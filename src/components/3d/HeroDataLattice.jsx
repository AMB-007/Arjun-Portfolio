import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { getThemeTokens } from "@/config/theme.config";

/**
 * Calm monochrome 3D data lattice (slate accent + subtle bronze glint nodes).
 * - Sits strictly behind the hero portrait column on desktop; no text labels.
 * - Reads CSS theme tokens live when light/dark toggles.
 * - Fades out cleanly before the About section.
 */
export function HeroDataLattice({ isDark = false, onPerformanceDrop }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile) return; // Keep mobile ultra-lightweight using DataLatticePoster SVG

    const nodeCount = 104;
    const connectionDistance = 2.65;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0, 10.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      if (onPerformanceDrop) onPerformanceDrop();
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    const readThemeColors = () => {
      const darkNow = document.documentElement.classList.contains("dark");
      const fallback = getThemeTokens(darkNow);
      const styles = getComputedStyle(document.documentElement);
      const bg = styles.getPropertyValue("--bg").trim() || fallback.bg;
      const accent = styles.getPropertyValue("--accent").trim() || fallback.accent;
      const highlight = styles.getPropertyValue("--highlight").trim() || fallback.highlight;
      return {
        bg: new THREE.Color(bg),
        accent: new THREE.Color(accent),
        highlight: new THREE.Color(highlight),
      };
    };

    const initialColors = readThemeColors();
    const currentAccent = initialColors.accent.clone();
    const currentHighlight = initialColors.highlight.clone();
    scene.fog = new THREE.Fog(initialColors.bg, 7.5, 17);

    // Deterministic spherical cluster positioned cleanly behind right portrait column
    const basePositions = [];
    const nodeIsBronze = [];
    for (let i = 0; i < nodeCount; i++) {
      // Fibonacci-like quasi-random distribution for calm structure
      const t = (i + 0.5) / nodeCount;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.6 + ((i * 73) % 100) / 100 * 1.45;

      const x = r * Math.sin(phi) * Math.cos(theta) * 1.05;
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.15;
      const z = r * Math.cos(phi) * 0.85;

      basePositions.push(new THREE.Vector3(x, y, z));
      nodeIsBronze.push(i % 7 === 0); // ~14% subtle bronze nodes
    }

    const nodeGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: isDark ? 0.68 : 0.52,
    });

    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      dummy.position.copy(basePositions[i]);
      dummy.scale.setScalar(nodeIsBronze[i] ? 1.25 : 0.9);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);
      instancedNodes.setColorAt(i, nodeIsBronze[i] ? currentHighlight : currentAccent);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;

    const linePairs = [];
    for (let i = 0; i < nodeCount; i++) {
      let count = 0;
      for (let j = i + 1; j < nodeCount; j++) {
        if (basePositions[i].distanceTo(basePositions[j]) < connectionDistance && count < 3) {
          linePairs.push(
            basePositions[i].x, basePositions[i].y, basePositions[i].z,
            basePositions[j].x, basePositions[j].y, basePositions[j].z
          );
          count++;
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePairs, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: currentAccent,
      transparent: true,
      opacity: isDark ? 0.22 : 0.16,
      depthWrite: false,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);

    const latticeGroup = new THREE.Group();
    latticeGroup.add(instancedNodes);
    latticeGroup.add(lineSegments);
    latticeGroup.position.set(2.35, 0, -0.6);
    scene.add(latticeGroup);

    // Damped pointer parallax (max ~6 degrees = 0.105 rad)
    let targetRotX = 0;
    let targetRotY = 0;
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotY = nx * 0.105;
      targetRotX = -ny * 0.085;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Fade completely out by About section
    let targetOpacity = 1.0;
    const handleScroll = () => {
      const limit = Math.max(400, window.innerHeight * 0.85);
      const progress = Math.min(1, Math.max(0, (window.scrollY || 0) / limit));
      targetOpacity = 1.0 - progress;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    let rafId;
    let lastTime = performance.now();
    const startTime = performance.now();
    let lowFpsTime = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || targetOpacity <= 0.02) return;

      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (delta > 0) {
        const fps = 1 / delta;
        if (fps < 34) {
          lowFpsTime += delta;
          if (lowFpsTime > 2.0 && onPerformanceDrop) {
            onPerformanceDrop();
            return;
          }
        } else {
          lowFpsTime = Math.max(0, lowFpsTime - delta * 0.5);
        }
      }

      const elapsed = (now - startTime) * 0.001;
      const darkNow = document.documentElement.classList.contains("dark");
      const targetColors = readThemeColors();

      currentAccent.lerp(targetColors.accent, 0.08);
      currentHighlight.lerp(targetColors.highlight, 0.08);
      scene.fog.color.lerp(targetColors.bg, 0.08);

      lineMat.color.copy(currentAccent);
      lineMat.opacity = (darkNow ? 0.22 : 0.16) * targetOpacity;
      nodeMat.opacity = (darkNow ? 0.68 : 0.52) * targetOpacity;

      for (let i = 0; i < nodeCount; i++) {
        instancedNodes.setColorAt(i, nodeIsBronze[i] ? currentHighlight : currentAccent);
      }
      if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;

      latticeGroup.rotation.y += (targetRotY + elapsed * 0.035 - latticeGroup.rotation.y) * 0.04;
      latticeGroup.rotation.x += (targetRotX + Math.sin(elapsed * 0.2) * 0.02 - latticeGroup.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);

      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark, onPerformanceDrop]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
}

export default HeroDataLattice;
