import { BoundingBox, DetectionStatus } from './smoothing';
import { BiometricTelemetry } from './biometricAnalyzer';

interface DrawOverlayOptions {
  canvas: HTMLCanvasElement;
  box: BoundingBox;
  status: DetectionStatus;
  confidence: number;
  mirrored?: boolean;
  isSimulated?: boolean;
  renderVirtualScene?: boolean;
  telemetry?: BiometricTelemetry | null;
  showHud?: boolean;
}

/**
 * Draws rounded corner-bracket bounding boxes, secondary detected face frames,
 * landmark-anchored ROI boxes, and bottom-left biometric OSD cleanly without mirroring text.
 */
export function drawOverlay({
  canvas,
  box,
  status,
  confidence,
  mirrored = true,
  isSimulated = false,
  telemetry,
  showHud = true,
}: DrawOverlayOptions) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);

  // If no face detected, render subtle central alignment reticle
  if (status === 'NO_FACE') {
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 8]);
    const guideW = width * 0.44;
    const guideH = height * 0.56;
    const guideX = (width - guideW) / 2;
    const guideY = (height - guideH) / 2;
    roundRect(ctx, guideX, guideY, guideW, guideH, 22);
    ctx.stroke();
    ctx.setLineDash([]);

    const midX = width / 2;
    const midY = height / 2;
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(midX - 14, midY);
    ctx.lineTo(midX + 14, midY);
    ctx.moveTo(midX, midY - 14);
    ctx.lineTo(midX, midY + 14);
    ctx.stroke();

    ctx.fillStyle = '#00E5FF';
    ctx.font = '600 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SCANNING FOR FACE · LOOK TOWARD CAMERA', midX, guideY + guideH + 22);
    ctx.restore();
    return;
  }

  // Secondary faces (when multi-face detected in frame)
  if (telemetry?.extraBoxes && telemetry.extraBoxes.length > 0) {
    ctx.save();
    telemetry.extraBoxes.forEach((eb, index) => {
      let ex = eb.x * width;
      const ey = eb.y * height;
      const ew = eb.width * width;
      const eh = eb.height * height;
      if (mirrored) ex = width - (ex + ew);

      ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      roundRect(ctx, ex, ey, ew, eh, 14);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(0, 229, 255, 0.9)';
      ctx.font = '600 10px ui-monospace, monospace';
      ctx.fillText(`SUBJECT #${index + 2}`, ex + 8, Math.max(14, ey - 6));
    });
    ctx.restore();
  }

  // Primary Face Coordinates
  let pixelX = box.x * width;
  const pixelY = box.y * height;
  const pixelW = box.width * width;
  const pixelH = box.height * height;

  if (mirrored) {
    pixelX = width - (pixelX + pixelW);
  }

  let strokeColor = '#FFC145';
  let fillColor = 'rgba(255, 193, 69, 0.10)';
  let labelText = `IMPROPER MASK ${Math.round(confidence * 100)}%`;

  if (status === 'MASK_ON') {
    strokeColor = '#00FF9D';
    fillColor = 'rgba(0, 255, 157, 0.11)';
    labelText = `MASK ON ${Math.round(confidence * 100)}%`;
  } else if (status === 'NO_MASK') {
    strokeColor = '#FF4D6D';
    fillColor = 'rgba(255, 77, 109, 0.11)';
    labelText = `NO MASK ${Math.round(confidence * 100)}%`;
  }

  // 1. Rounded Translucent Frame + Glow
  ctx.save();
  ctx.shadowColor = strokeColor;
  ctx.shadowBlur = 16;
  ctx.fillStyle = fillColor;
  roundRect(ctx, pixelX, pixelY, pixelW, pixelH, 20);
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  roundRect(ctx, pixelX, pixelY, pixelW, pixelH, 20);
  ctx.stroke();
  ctx.restore();

  // 2. Corner Brackets
  const bracket = Math.min(30, pixelW * 0.22);
  ctx.lineWidth = 4;
  ctx.strokeStyle = strokeColor;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(pixelX, pixelY + bracket);
  ctx.lineTo(pixelX, pixelY);
  ctx.lineTo(pixelX + bracket, pixelY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pixelX + pixelW - bracket, pixelY);
  ctx.lineTo(pixelX + pixelW, pixelY);
  ctx.lineTo(pixelX + pixelW, pixelY + bracket);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pixelX, pixelY + pixelH - bracket);
  ctx.lineTo(pixelX, pixelY + pixelH);
  ctx.lineTo(pixelX + bracket, pixelY + pixelH);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(pixelX + pixelW - bracket, pixelY + pixelH);
  ctx.lineTo(pixelX + pixelW, pixelY + pixelH);
  ctx.lineTo(pixelX + pixelW, pixelY + pixelH - bracket);
  ctx.stroke();

  // 3. Scanning Sweep Inside Face Box
  const scanProgress = (Math.sin(Date.now() * 0.003) + 1) / 2;
  const laserY = pixelY + scanProgress * pixelH;
  ctx.save();
  const laserGrad = ctx.createLinearGradient(pixelX, laserY, pixelX + pixelW, laserY);
  laserGrad.addColorStop(0, 'rgba(0, 229, 255, 0)');
  laserGrad.addColorStop(0.5, strokeColor);
  laserGrad.addColorStop(1, 'rgba(0, 229, 255, 0)');
  ctx.strokeStyle = laserGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pixelX + 6, laserY);
  ctx.lineTo(pixelX + pixelW - 6, laserY);
  ctx.stroke();
  ctx.restore();

  // 4. Landmark-Anchored Sub-Zones (Cheek skin references + Nose/Airway ROI)
  if (showHud && telemetry) {
    ctx.save();
    const drawZone = (rel: BoundingBox, stroke: string, label: string) => {
      let zx = rel.x * width;
      const zy = rel.y * height;
      const zw = rel.width * width;
      const zh = rel.height * height;
      if (mirrored) zx = width - (zx + zw);

      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      roundRect(ctx, zx, zy, zw, zh, 6);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = stroke;
      ctx.font = '600 8px ui-monospace, monospace';
      ctx.fillText(label, zx + 3, zy + zh - 3);
    };

    drawZone(telemetry.cheekLeftBox, 'rgba(0, 229, 255, 0.72)', 'CHEEK REF');
    drawZone(telemetry.cheekRightBox, 'rgba(0, 229, 255, 0.72)', 'CHEEK REF');
    drawZone(
      telemetry.airwayBox,
      status === 'MASK_ON'
        ? 'rgba(0, 255, 157, 0.85)'
        : status === 'NO_MASK'
        ? 'rgba(255, 77, 109, 0.85)'
        : 'rgba(255, 193, 69, 0.85)',
      status === 'MASK_ON' ? 'AIRWAY OCCLUDED' : status === 'NO_MASK' ? 'EXPOSED AIRWAY' : 'PARTIAL ROI'
    );
    ctx.restore();
  }

  // 5. Primary Status Pill Above Head
  const pillPaddingX = 14;
  const pillHeight = 28;
  ctx.font = '700 12px ui-monospace, monospace';
  const textWidth = ctx.measureText(labelText).width;
  const pillWidth = textWidth + pillPaddingX * 2 + 16;
  const pillX = Math.max(10, Math.min(width - pillWidth - 10, pixelX));
  const pillY = Math.max(40, pixelY - pillHeight - 8);

  ctx.save();
  ctx.fillStyle = strokeColor;
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 10;
  roundRect(ctx, pillX, pillY, pillWidth, pillHeight, 14);
  ctx.fill();

  ctx.fillStyle = '#070B14';
  ctx.font = 'bold 12px sans-serif';
  const iconSymbol = status === 'MASK_ON' ? '✓' : status === 'NO_MASK' ? '✕' : '!';
  ctx.fillText(iconSymbol, pillX + 11, pillY + 18);

  ctx.font = '700 12px ui-monospace, monospace';
  ctx.fillText(labelText, pillX + 27, pillY + 18);
  ctx.restore();

  // 6. Corner Telemetry HUD (Bottom-Left so top camera status bar stays unobstructed)
  if (showHud && telemetry && telemetry.faceFound) {
    ctx.save();
    const hudW = 220;
    const hudH = 84;
    const hudX = 12;
    const hudY = Math.max(12, height - hudH - 12);

    ctx.fillStyle = 'rgba(7, 11, 20, 0.82)';
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
    ctx.lineWidth = 1;
    roundRect(ctx, hudX, hudY, hudW, hudH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#00E5FF';
    ctx.font = '700 9px ui-monospace, monospace';
    ctx.fillText(
      telemetry.engineUsed === 'BLAZEFACE_NN' ? 'BLAZEFACE NEURAL HUD · ROI' : 'BIOMETRIC HUD · ROI',
      hudX + 10,
      hudY + 15
    );

    ctx.font = '500 9px ui-monospace, monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('OCCLUSION:', hudX + 10, hudY + 33);
    ctx.fillStyle = status === 'MASK_ON' ? '#00FF9D' : status === 'NO_MASK' ? '#FF4D6D' : '#FFC145';
    ctx.fillText(`${Math.round(telemetry.maskOcclusionScore * 100)}%`, hudX + 125, hudY + 33);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText('LIGHT / ALIGN:', hudX + 10, hudY + 49);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(`${telemetry.lightingQuality} · ${telemetry.faceAlignment}`, hudX + 105, hudY + 49);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText('BARRIER TYPE:', hudX + 10, hudY + 66);
    ctx.fillStyle = '#E2E8F0';
    const matShort =
      telemetry.maskTypeEstimate === 'SURGICAL_BLUE'
        ? 'SURGICAL BLUE'
        : telemetry.maskTypeEstimate === 'WHITE_N95'
        ? 'WHITE N95'
        : telemetry.maskTypeEstimate === 'DARK_FABRIC'
        ? 'DARK FABRIC'
        : telemetry.maskTypeEstimate === 'COLOR_FABRIC'
        ? 'COLOR FABRIC'
        : 'NONE';
    ctx.fillText(matShort, hudX + 105, hudY + 66);

    ctx.restore();
  }

  if (isSimulated) {
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    roundRect(ctx, width - 130, height - 34, 118, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 10px ui-monospace, monospace';
    ctx.fillText('SIMULATED MODE', width - 122, height - 19);
    ctx.restore();
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
