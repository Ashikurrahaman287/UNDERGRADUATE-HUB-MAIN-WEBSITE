"use client";

import { motion, useReducedMotion } from "framer-motion";

const venturePaths = [
  "M145 315 C182 270 215 224 257 195",
  "M257 195 C288 175 319 166 350 166",
  "M350 166 C381 166 412 175 443 195",
  "M443 195 C485 224 518 270 555 315",
  "M145 315 C186 351 217 392 252 430",
  "M555 315 C514 351 483 392 448 430",
  "M257 195 C276 287 303 366 350 460",
  "M443 195 C424 287 397 366 350 460",
  "M145 315 C265 292 435 292 555 315",
  "M252 430 C304 451 396 451 448 430",
  "M257 195 C306 254 394 254 443 195",
];

const networkNodes = [
  { x: 145, y: 315 },
  { x: 257, y: 195 },
  { x: 350, y: 166 },
  { x: 443, y: 195 },
  { x: 555, y: 315 },
  { x: 252, y: 430 },
  { x: 350, y: 460 },
  { x: 448, y: 430 },
];

export function HeroVentureNetwork() {
  const prefersReducedMotion = useReducedMotion();
  const transitionDuration = prefersReducedMotion ? 0 : 1.05;

  return (
    <svg
      aria-labelledby="venture-network-title venture-network-description"
      className="hero-venture-network"
      role="img"
      viewBox="0 0 700 620"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="venture-network-title">A connected venture landscape</title>
      <desc id="venture-network-description">
        A connected lattice links ideas with businesses, platforms, and
        experiences to represent shared opportunities.
      </desc>
      <defs>
        <linearGradient id="venture-flow" x1="12%" x2="88%" y1="90%" y2="10%">
          <stop offset="0%" stopColor="#315BFF" stopOpacity="0.32" />
          <stop offset="53%" stopColor="#5276FF" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#8296D9" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <g aria-hidden="true" className="hero-venture-network__grid">
        <path d="M350 88V518M78 350H622M111 267H589M151 184H549" />
        <path d="M78 350 350 500 622 350M111 267 350 399 589 267M151 184 350 295 549 184" />
        <path d="M78 350 151 184M210 423 257 158M350 500V88M490 423 443 158M622 350 549 184" />
      </g>

      <g aria-hidden="true" className="hero-venture-network__structure">
        <path d="M78 350 350 500 622 350" />
        <path d="M111 267 350 399 589 267" />
        <path d="M151 184 350 295 549 184" />
      </g>

      <g className="hero-venture-network__paths">
        {venturePaths.map((path, index) => (
          <motion.path
            animate={{ opacity: 1, pathLength: 1 }}
            d={path}
            initial={{ opacity: 0.25, pathLength: 0 }}
            key={path}
            stroke={index === 8 ? "url(#venture-flow)" : "#8296D9"}
            strokeOpacity={index === 8 ? 1 : 0.62}
            strokeWidth={index === 8 ? 2.2 : 1.4}
            transition={{
              duration: transitionDuration,
              delay: prefersReducedMotion ? 0 : index * 0.11,
              ease: "easeOut",
            }}
          />
        ))}
      </g>

      <g aria-hidden="true" className="hero-venture-network__nodes">
        {networkNodes.map((node, index) => (
          <rect
            height={index === 2 || index === 6 ? 10 : 8}
            key={`${node.x}-${node.y}`}
            transform={`rotate(45 ${node.x} ${node.y})`}
            width={index === 2 || index === 6 ? 10 : 8}
            x={node.x - (index === 2 || index === 6 ? 5 : 4)}
            y={node.y - (index === 2 || index === 6 ? 5 : 4)}
          />
        ))}
      </g>

      <g aria-hidden="true" className="hero-venture-network__labels">
        <text textAnchor="end" x="128" y="304">IDEAS</text>
        <text textAnchor="middle" x="350" y="128">BUILD</text>
        <text textAnchor="start" x="573" y="304">OPPORTUNITY</text>
      </g>
    </svg>
  );
}
