import React, { useEffect, useRef } from 'react';
import { drawCountryball } from '../data/countries';
import { HatId } from '../types/game';

interface Props {
  countryId: string;
  hat?: HatId;
  size?: number;
  sunglasses?: boolean;
  beard?: boolean;
  className?: string;
}

export const CountryballPreview: React.FC<Props> = ({
  countryId,
  hat = 'none',
  size = 56,
  sunglasses = false,
  beard = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    drawCountryball(ctx, {
      countryId,
      x: size / 2,
      y: size * 0.56,
      radius: size * 0.34,
      lookAngle: 0.25,
      hat,
      sunglasses,
      beard,
    });
  }, [countryId, hat, size, sunglasses, beard]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`shrink-0 ${className}`}
    />
  );
};
