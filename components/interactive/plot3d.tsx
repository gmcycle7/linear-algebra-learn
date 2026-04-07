"use client";

/**
 * Shared 3D plotting infrastructure built on react-three-fiber.
 *
 * Every 3D interactive in the site renders inside a `<Plot3D>` wrapper that
 * provides:
 *   - a fixed-aspect square Canvas
 *   - a sane camera + lighting setup
 *   - mouse orbit / zoom / pan controls (drei's OrbitControls)
 *   - axis lines for x, y, z (red / green / blue)
 *   - a faint ground grid
 *
 * Children should use react-three-fiber primitives (`<mesh>`, `<line>`, etc.)
 * directly. Coordinate units are math units; we don't apply any scaling.
 */

import { Canvas } from "@react-three/fiber";
import { Grid, Line, OrbitControls } from "@react-three/drei";
import { useTheme } from "@/components/layout/theme-provider";

const RANGE = 4; // half-range of math coordinates we expect

type Plot3DProps = {
  /** Optional starting camera position. */
  cameraPosition?: [number, number, number];
  /** Show the dashed ground grid. Default true. */
  showGrid?: boolean;
  /** Show the colored axes. Default true. */
  showAxes?: boolean;
  /** Children are r3f primitives drawn in math coordinates. */
  children: React.ReactNode;
};

export function Plot3D({
  cameraPosition = [6, 5, 6],
  showGrid = true,
  showAxes = true,
  children,
}: Plot3DProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const gridColor = isDark ? "#2a3245" : "#d4d8e0";
  const fadeOrigin = isDark ? "#181c28" : "#f6f7f8";

  return (
    <div className="w-full max-w-md">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-bg-soft">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: cameraPosition, fov: 45, near: 0.1, far: 100 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[5, 8, 5]} intensity={0.7} />
          <directionalLight position={[-4, -2, -3]} intensity={0.25} />

          {showGrid && (
            <Grid
              args={[2 * RANGE, 2 * RANGE]}
              cellSize={1}
              cellThickness={0.6}
              cellColor={gridColor}
              sectionSize={RANGE}
              sectionThickness={1.0}
              sectionColor={gridColor}
              fadeDistance={3 * RANGE}
              fadeStrength={1}
              infiniteGrid={false}
              followCamera={false}
              position={[0, 0, 0]}
            />
          )}

          {showAxes && <Axes3D length={RANGE} />}

          {children}

          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            minDistance={3}
            maxDistance={20}
            target={[0, 0, 0]}
          />
        </Canvas>
        <p className="pointer-events-none absolute bottom-2 right-3 text-[10px] text-fg-muted">
          拖滑鼠旋轉 · 滾輪縮放
        </p>
        {/* fade out the corner watermark on dark mode for contrast */}
        <span className="hidden" style={{ background: fadeOrigin }} />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- */
/* Colored axis lines.                                                */
/* ----------------------------------------------------------------- */
function Axes3D({ length }: { length: number }) {
  return (
    <>
      <Line
        points={[
          [-length, 0, 0],
          [length, 0, 0],
        ]}
        color="#ef4444"
        lineWidth={1.6}
      />
      <Line
        points={[
          [0, -length, 0],
          [0, length, 0],
        ]}
        color="#22c55e"
        lineWidth={1.6}
      />
      <Line
        points={[
          [0, 0, -length],
          [0, 0, length],
        ]}
        color="#3b82f6"
        lineWidth={1.6}
      />
    </>
  );
}
