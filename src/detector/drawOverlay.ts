import { BoundingBox, DetectionStatus } from './smoothing';
import { BiometricTelemetry } from './biometricAnalyzer';

export interface OverlayRenderOptions {
  canvas: HTMLCanvasElement;
  box: BoundingBox;
  status: DetectionStatus;
  confidence: number;
  mirrored?: boolean;
  isSimulated?: boolean;
  renderVirtualScene?: boolean;
  telemetry?: BiometricTelemetry;
  showHud?: boolean;
}

/**
 * Renders high-precision bounding box, corner brackets, scan line,
 * anatomical ROI wireframes, and biometric HUD telemetry on the canvas.
 */
export function drawOverlay({
  canvas,
  box,
  status,
  confidence,
  mirrored = true,
  isSimulated = false,
  renderVirtualScene = false,
  telemetry,
  showHud = true,
}: OverlayRenderOptions) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  // Clear previous frame
  ctx.clearRect(0, 0, width, height);

  // If virtual scene simulation is active, render simulated camera video feed
  if (renderVirtualScene) {
    // Dark futuristic background
    const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 40, width / 2, height / 2, width / 1.5);
    bgGrad.addColorStop(0, '#152038');
    bgGrad.addColorStop(1, '#070B14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Camera header OSD text
    ctx.fillStyle = '#2DD4BF';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText('● LIVE FEED: GATE-01 [VIRTUAL SIMULATION]', 16, 26);
    ctx.fillStyle = '#64748B';
    ctx.fillText(new Date().toLocaleTimeString(), 16, 42);

    // Render virtual visitor avatar
    const cx = width / 2;
    const cy = height * 0.48;

    // Body shoulders
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.ellipse(cx, height + 40, 160, 120, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(cx - 24, cy + 50, 48, 60);

    // Head
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 65, 85, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(cx, cy - 25, 70, Math.PI * 1.05, Math.PI * 1.95, false);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(cx - 22, cy - 8, 4.5, 0, Math.PI * 2);
    ctx.arc(cx + 22, cy - 8, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy - 18);
    ctx.lineTo(cx - 12, cy - 18);
    ctx.moveTo(cx + 12, cy - 18);
    ctx.lineTo(cx + 32, cy - 18);
    ctx.stroke();

    // Nose
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 2);
    ctx.lineTo(cx, cy + 18);
    ctx.lineTo(cx - 4, cy + 22);
    ctx.stroke();

    if (status === 'MASK_ON') {
      // Protective teal mask
      ctx.fillStyle = '#0D9488';
      ctx.beginPath();
      ctx.moveTo(cx - 46, cy + 18);
      ctx.lineTo(cx, cy + 24);
      ctx.lineTo(cx + 46, cy + 18);
      ctx.lineTo(cx + 44, cy + 62);
      ctx.quadraticCurveTo(cx, cy + 76, cx - 44, cy + 62);
      ctx.closePath();
      ctx.fill();

      // Mask folds
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 38, cy + 34);
      ctx.lineTo(cx + 38, cy + 34);
      ctx.moveTo(cx - 36, cy + 46);
      ctx.lineTo(cx + 36, cy + 46);
      ctx.stroke();

      // Ear loops
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 46, cy + 24);
      ctx.quadraticCurveTo(cx - 62, cy + 30, cx - 44, cy + 54);
      ctx.moveTo(cx + 46, cy + 24);
      ctx.quadraticCurveTo(cx + 62, cy + 30, cx + 44, cy + 54);
      ctx.stroke();
    } else {
      // Unmasked Mouth
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy + 36, 16, 0.2, Math.PI - 0.2, false);
      ctx.stroke();
    }
  }

  // If no face detected, show high-tech alignment guide
  if (status === 'NO_FACE') {
    ctx.save();
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 8]);
    const guideW = width * 0.46;
    const guideH = height * 0.58;
    const guideX = (width - guideW) / 2;
    const guideY = (height - guideH) / 2;
    roundRect(ctx, guideX, guideY, guideW, guideH, 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Central crosshair
    const midX = width / 2;
    const midY = height / 2;
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(midX - 14, midY);
    ctx.lineTo(midX + 14, midY);
    ctx.moveTo(midX, midY - 14);
    ctx.lineTo(midX, midY + 14);
    ctx.stroke();

    ctx.fillStyle = '#2DD4BF';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ALIGN VISITOR PORTRAIT WITHIN FRAME', midX, guideY + guideH + 24);
    ctx.restore();
    return;
  }

  // Calculate pixel coordinates from normalized box
  let pixelX = box.x * width;
  const pixelY = box.y * height;
  const pixelW = box.width * width;
  const pixelH = box.height * height;

  // Mirror X if camera video is mirrored
  if (mirrored) {
    pixelX = width - (pixelX + pixelW);
  }

  // Determine colors based on status
  let strokeColor = '#F59E0B'; // Amber / Uncertain
  let fillColor = 'rgba(245, 158, 11, 0.10)';
  let labelText = `UNCERTAIN ${Math.round(confidence * 100)}%`;

  if (status === 'MASK_ON') {
    strokeColor = '#10B981'; // Safe emerald green
    fillColor = 'rgba(16, 185, 129, 0.12)';
    labelText = `MASK ON ${Math.round(confidence * 100)}%`;
  } else if (status === 'NO_MASK') {
    strokeColor = '#F43F5E'; // Danger red
    fillColor = 'rgba(244, 63, 94, 0.12)';
    labelText = `NO MASK ${Math.round(confidence * 100)}%`;
  }

  // 1. Draw rounded box with subtle glow
  ctx.save();
  ctx.shadowColor = strokeColor;
  ctx.shadowBlur = 14;

  ctx.fillStyle = fillColor;
  roundRect(ctx, pixelX, pixelY, pixelW, pixelH, 18);
  ctx.fill();

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  roundRect(ctx, pixelX, pixelY, pixelW, pixelH, 18);
  ctx.stroke();
  ctx.restore();

  // 2. High-Tech Corner Brackets
  const bracketLength = Math.min(32, pixelW * 0.22);
  ctx.lineWidth = 4;
  ctx.strokeStyle = strokeColor;
  ctx.lineCap = 'round';

  // Top-Left
  ctx.beginPath();
  ctx.moveTo(pixelX, pixelY + bracketLength);
  ctx.lineTo(pixelX, pixelY);
  ctx.lineTo(pixelX + bracketLength, pixelY);
  ctx.stroke();

  // Top-Right
  ctx.beginPath();
  ctx.moveTo(pixelX + pixelW - bracketLength, pixelY);
  ctx.lineTo(pixelX + pixelW, pixelY);
  ctx.lineTo(pixelX + pixelW, pixelY + bracketLength);
  ctx.stroke();

  // Bottom-Left
  ctx.beginPath();
  ctx.moveTo(pixelX, pixelY + pixelH - bracketLength);
  ctx.lineTo(pixelX, pixelY + pixelH);
  ctx.lineTo(pixelX + bracketLength, pixelY + pixelH);
  ctx.stroke();

  // Bottom-Right
  ctx.beginPath();
  ctx.moveTo(pixelX + pixelW - bracketLength, pixelY + pixelH);
  ctx.lineTo(pixelX + pixelW, pixelY + pixelH);
  ctx.lineTo(pixelX + pixelW, pixelY + pixelH - bracketLength);
  ctx.stroke();

  // 3. Dynamic Animated Scanning Laser
  const scanTime = Date.now() * 0.0025;
  const scanProgress = (Math.sin(scanTime) + 1) / 2; // oscillates 0 to 1
  const laserY = pixelY + scanProgress * pixelH;

  ctx.save();
  const laserGrad = ctx.createLinearGradient(pixelX, laserY, pixelX + pixelW, laserY);
  laserGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
  laserGrad.addColorStop(0.5, strokeColor);
  laserGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
  ctx.strokeStyle = laserGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pixelX + 6, laserY);
  ctx.lineTo(pixelX + pixelW - 6, laserY);
  ctx.stroke();
  ctx.restore();

  // 4. Biometric Sub-Zone Wireframes (When HUD is active)
  if (showHud) {
    ctx.save();

    // A. Cheek Skin Reference Zones (Left & Right cheeks — immune to hair/bangs)
    const drawCheek = (boxRel: BoundingBox, label: string) => {
      let chX = boxRel.x * width;
      const chY = boxRel.y * height;
      const chW = boxRel.width * width;
      const chH = boxRel.height * height;
      if (mirrored) chX = width - (chX + chW);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)'; // Sky blue
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      roundRect(ctx, chX, chY, chW, chH, 5);
      ctx.stroke();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.font = '600 8px "JetBrains Mono", monospace';
      ctx.fillText(label, chX + 2, chY + chH - 3);
    };

    if (telemetry) {
      drawCheek(telemetry.cheekLeftBox, 'REF: CHEEK L');
      drawCheek(telemetry.cheekRightBox, 'REF: CHEEK R');
    }

    // B. Lower Airway / Mask ROI Zone
    const awBox = telemetry?.airwayBox || {
      x: box.x + box.width * 0.18,
      y: box.y + box.height * 0.54,
      width: box.width * 0.64,
      height: box.height * 0.38,
    };

    let awX = awBox.x * width;
    const awY = awBox.y * height;
    const awW = awBox.width * width;
    const awH = awBox.height * height;
    if (mirrored) awX = width - (awX + awW);

    ctx.strokeStyle = status === 'MASK_ON' ? 'rgba(16, 185, 129, 0.8)' : 'rgba(244, 63, 94, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    roundRect(ctx, awX, awY, awW, awH, 8);
    ctx.stroke();
    ctx.setLineDash([]);

    const zoneLabel = status === 'MASK_ON' ? '● MASK BARRIER VERIFIED' : '● EXPOSED AIRWAY';
    ctx.fillStyle = status === 'MASK_ON' ? '#34D399' : '#FB7185';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillText(zoneLabel, awX + 6, awY + awH - 6);

    ctx.restore();
  }

  // 5. Draw Primary Status Pill Badge above Head
  const pillPaddingX = 14;
  const pillHeight = 28;
  ctx.font = '600 13px "JetBrains Mono", monospace';
  const textMetrics = ctx.measureText(labelText);
  const pillWidth = textMetrics.width + pillPaddingX * 2 + 18;
  const pillX = Math.max(10, Math.min(width - pillWidth - 10, pixelX));
  const pillY = Math.max(12, pixelY - pillHeight - 8);

  ctx.save();
  ctx.fillStyle = strokeColor;
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 8;
  roundRect(ctx, pillX, pillY, pillWidth, pillHeight, 14);
  ctx.fill();

  // Pill icon symbol
  ctx.fillStyle = '#070B14';
  ctx.font = 'bold 12px sans-serif';
  const iconSymbol = status === 'MASK_ON' ? '✓' : status === 'NO_MASK' ? '✕' : '?';
  ctx.fillText(iconSymbol, pillX + 11, pillY + 18);

  // Pill text
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText(labelText, pillX + 28, pillY + 18);
  ctx.restore();

  // 6. Corner Biometric Telemetry OSD (Top Left)
  if (showHud && telemetry && telemetry.faceFound) {
    ctx.save();
    const hudW = 210;
    const hudH = 86;
    const hudX = 12;
    const hudY = 12;

    ctx.fillStyle = 'rgba(7, 11, 20, 0.85)';
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.4)';
    ctx.lineWidth = 1;
    roundRect(ctx, hudX, hudY, hudW, hudH, 8);
    ctx.fill();
    ctx.stroke();

    // Top Header
    ctx.fillStyle = '#2DD4BF';
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.fillText('BIOMETRIC SCAN HUD · V2.4', hudX + 10, hudY + 16);

    // Separator line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(hudX + 6, hudY + 22);
    ctx.lineTo(hudX + hudW - 6, hudY + 22);
    ctx.stroke();

    // Rows
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('OCCLUSION INDEX:', hudX + 10, hudY + 36);
    ctx.fillStyle = status === 'MASK_ON' ? '#34D399' : '#FB7185';
    ctx.fillText(`${Math.round(telemetry.maskOcclusionScore * 100)}%`, hudX + 140, hudY + 36);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText('ALIGNMENT:', hudX + 10, hudY + 50);
    ctx.fillStyle = telemetry.faceAlignment === 'OPTIMAL' ? '#38BDF8' : '#FBBF24';
    ctx.fillText(telemetry.faceAlignment, hudX + 140, hudY + 50);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText('LIGHTING:', hudX + 10, hudY + 64);
    ctx.fillStyle = telemetry.lightingQuality === 'OPTIMAL' ? '#34D399' : '#FBBF24';
    ctx.fillText(telemetry.lightingQuality, hudX + 140, hudY + 64);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText('MATERIAL EST:', hudX + 10, hudY + 78);
    ctx.fillStyle = '#E2E8F0';
    const matShort = telemetry.maskTypeEstimate === 'SURGICAL_BLUE' ? 'SURGICAL BLUE' :
                     telemetry.maskTypeEstimate === 'WHITE_N95' ? 'WHITE N95' :
                     telemetry.maskTypeEstimate === 'DARK_FABRIC' ? 'DARK FABRIC' :
                     telemetry.maskTypeEstimate === 'COLOR_FABRIC' ? 'FABRIC/COLOR' : 'NONE';
    ctx.fillText(matShort, hudX + 140, hudY + 78);

    ctx.restore();
  }

  // 7. If simulated demo mode, draw small badge in corner
  if (isSimulated) {
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 1;
    const simBadgeW = 120;
    const simBadgeH = 22;
    roundRect(ctx, width - simBadgeW - 12, 12, simBadgeW, simBadgeH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillText('SIMULATED MODE', width - simBadgeW - 4, 27);
    ctx.restore();
  }
}

/**
 * Helper to draw rounded rectangle on 2D context
 */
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
