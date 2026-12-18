import * as THREE from 'three';
import type { SkyPhase, WeatherType } from '../store/useWorkspaceStore';

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCachedCanvas(
  key: string,
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, width, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

/**
 * Main Ultrawide Monitor: Sleek studio wave wallpaper + crisp code/terminal overlay.
 */
export function getMainTerminalTexture(): THREE.CanvasTexture {
  return createCachedCanvas('main-terminal-v3', 1024, 440, (ctx, w, h) => {
    // Deep studio gradient + flowing wave ribbon
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0f1c2e');
    bg.addColorStop(0.55, '#193550');
    bg.addColorStop(1, '#0b1523');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Abstract soft silk waves (like reference ultrawide screen)
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 140 + i * 28);
      ctx.bezierCurveTo(
        w * 0.28,
        40 + i * 26,
        w * 0.62,
        360 - i * 18,
        w,
        180 + i * 22
      );
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = `rgba(125, 211, 252, ${0.06 + i * 0.02})`;
      ctx.fill();
    }

    // Translucent floating IDE window
    ctx.fillStyle = 'rgba(10, 16, 28, 0.84)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(120, 44, w - 240, h - 88, 14);
    ctx.fill();
    ctx.stroke();

    // Window traffic lights
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(146, 68, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(164, 68, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(182, 68, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 14px monospace';
    ctx.fillText('LoyaltyRewardService.php — zxc.dev', 210, 73);

    const codeLines = [
      ['<?php', '#c084fc'],
      ['namespace App\\Services;', '#94a3b8'],
      ['final class LoyaltyRewardService {', '#38bdf8'],
      ['    public function redeem(User $user, int $pts): LedgerEntry {', '#e2e8f0'],
      ['        return DB::transaction(fn () => $this->ledger->debit($user, $pts));', '#34d399'],
      ['    }', '#cbd5e1'],
      ['}', '#cbd5e1'],
    ];
    ctx.font = '500 16px monospace';
    codeLines.forEach(([line, col], i) => {
      ctx.fillStyle = col;
      ctx.fillText(line, 150, 122 + i * 28);
    });

    ctx.fillStyle = '#22d3ee';
    ctx.font = '600 14px monospace';
    ctx.fillText('benjie@zxc:~$ php artisan test   // PASS 18/18', 150, 344);
  });
}

/**
 * Project Showcase Monitor: Clean browser mockup preview of a project.
 */
export function getProjectMonitorTexture(
  key: string,
  title: string,
  category: string,
  accent: string,
  tags: string[]
): THREE.CanvasTexture {
  return createCachedCanvas(`proj-v2-${key}`, 512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#090f1b';
    ctx.fillRect(0, 0, w, h);

    // Browser Top Bar
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, w, 38);
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(78, 8, w - 102, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 12px monospace';
    ctx.fillText(`zxc.dev/work/${key}`, 92, 23);

    // Subtle radial glow
    const rad = ctx.createRadialGradient(w * 0.86, h * 0.25, 10, w * 0.86, h * 0.25, 220);
    rad.addColorStop(0, `${accent}3a`);
    rad.addColorStop(1, 'transparent');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 38, w, h - 38);

    // Category pill
    ctx.fillStyle = `${accent}24`;
    ctx.beginPath();
    ctx.roundRect(28, 62, 200, 26, 13);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.font = 'bold 12px monospace';
    ctx.fillText(category.toUpperCase().slice(0, 22), 40, 79);

    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px sans-serif';
    const words = title.split(' ');
    let line = '';
    let y = 132;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > w - 56) {
        ctx.fillText(line, 28, y);
        line = word;
        y += 38;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 28, y);

    // Mini UI wireframe bars
    ctx.fillStyle = 'rgba(30, 41, 59, 0.7)';
    ctx.beginPath();
    ctx.roundRect(28, 200, w - 56, 46, 8);
    ctx.fill();
    ctx.fillStyle = `${accent}55`;
    ctx.beginPath();
    ctx.roundRect(40, 214, 140, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(194, 214, 250, 18, 4);
    ctx.fill();

    // Tech tags
    let tx = 28;
    const ty = 266;
    ctx.font = '600 13px monospace';
    tags.slice(0, 4).forEach((tag) => {
      const tw = ctx.measureText(tag).width + 20;
      if (tx + tw < w - 28) {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(tx, ty, tw, 28, 7);
        ctx.fill();
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(tag, tx + 10, ty + 18);
        tx += tw + 8;
      }
    });
  });
}

export function getCareerWallTexture(): THREE.CanvasTexture {
  return createCachedCanvas('career-wall-portrait-v3', 640, 840, (ctx, w, h) => {
    ctx.fillStyle = '#090d18';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(167, 139, 250, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.fillStyle = '#a78bfa';
    ctx.font = '600 18px monospace';
    ctx.fillText('2017 — 2026', 48, 70);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('Career & Milestones', 48, 114);

    // Vertical timeline spine
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(88, 175);
    ctx.lineTo(88, h - 85);
    ctx.stroke();

    const nodes = [
      { year: '2017', title: 'STI College SHS', sub: 'Mobile & Web Dev Track', color: '#38bdf8' },
      { year: '2019', title: 'Codefest 2019', sub: 'Local Champion', color: '#fbbf24' },
      { year: '2023', title: 'BSIT Honors', sub: 'Magna Cum Laude • Valedictorian', color: '#34d399' },
      { year: '2023', title: '8NERGY IT Solutions', sub: 'Web Developer (ERP Systems)', color: '#22d3ee' },
      { year: '2025+', title: 'ThinkBIT Solutions', sub: 'Backend Web Developer', color: '#a78bfa' },
    ];

    nodes.forEach((n, i) => {
      const y = 200 + i * 130;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(88, y, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#090d18';
      ctx.beginPath();
      ctx.arc(88, y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = n.color;
      ctx.font = 'bold 18px monospace';
      ctx.fillText(n.year, 126, y - 16);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(n.title, 126, y + 14);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 17px sans-serif';
      ctx.fillText(n.sub, 126, y + 42);
    });
  });
}

/**
 * Authentic STI College Muñoz-EDSA Batch Valedictorian & Magna Cum Laude Certificate.
 */
export function getStiValedictorianCertTexture(): THREE.CanvasTexture {
  return createCachedCanvas('sti-valedictorian-cert-v1', 1024, 740, (ctx, w, h) => {
    // Ivory parchment paper
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#fdfbf4');
    bg.addColorStop(1, '#f5efe0');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Outer Royal Blue Frame + Inner Gold Filigree Trim (STI colors: #0055a5 & #d4af37)
    ctx.strokeStyle = '#004b93';
    ctx.lineWidth = 14;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    ctx.strokeStyle = 'rgba(0, 75, 147, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, w - 104, h - 104);

    // Gold corner ornaments
    [
      [42, 42],
      [w - 42, 42],
      [42, h - 42],
      [w - 42, h - 42],
    ].forEach(([cx, cy]) => {
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top STI Crest Shield + Institution Name
    ctx.fillStyle = '#004b93';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 46, 68, 92, 52, 8);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(w / 2 - 42, 72, 84, 44);
    ctx.fillStyle = '#facc15';
    ctx.font = '900 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STI', w / 2, 104);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('STI COLLEGE MUÑOZ-EDSA', w / 2, 158);

    ctx.fillStyle = '#004b93';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('CERTIFICATE OF ACADEMIC EXCELLENCE', w / 2, 220);

    // Gold divider
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.24, 240);
    ctx.lineTo(w * 0.76, 240);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = 'italic 21px Georgia, serif';
    ctx.fillText('is proudly conferred upon', w / 2, 286);

    // Recipient Name
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.fillText('BENJIE MAYBUENA', w / 2, 350);

    ctx.strokeStyle = '#004b93';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, 368);
    ctx.lineTo(w * 0.78, 368);
    ctx.stroke();

    // Honors & Degree
    ctx.fillStyle = '#334155';
    ctx.font = '21px Georgia, serif';
    ctx.fillText('for graduating with highest honors as', w / 2, 412);

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('MAGNA CUM LAUDE  •  BATCH VALEDICTORIAN', w / 2, 456);

    ctx.fillStyle = '#1e293b';
    ctx.font = '600 22px Georgia, serif';
    ctx.fillText('Bachelor of Science in Information Technology', w / 2, 498);
    ctx.fillStyle = '#64748b';
    ctx.font = '18px Georgia, serif';
    ctx.fillText('Class of 2023  •  Quezon City, Philippines', w / 2, 530);

    // Gold Foil Seal & Blue Ribbons (Lower Left)
    ctx.fillStyle = '#004b93';
    ctx.beginPath();
    ctx.moveTo(185, 595);
    ctx.lineTo(165, 675);
    ctx.lineTo(190, 658);
    ctx.lineTo(208, 675);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(215, 595);
    ctx.lineTo(202, 675);
    ctx.lineTo(222, 658);
    ctx.lineTo(242, 675);
    ctx.closePath();
    ctx.fill();

    const sealGrad = ctx.createRadialGradient(204, 590, 6, 204, 590, 44);
    sealGrad.addColorStop(0, '#fef08a');
    sealGrad.addColorStop(0.6, '#d4af37');
    sealGrad.addColorStop(1, '#92400e');
    ctx.fillStyle = sealGrad;
    ctx.beginPath();
    ctx.arc(204, 590, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(204, 590, 32, 0, Math.PI * 2);
    ctx.stroke();

    // Formal Signature Lines (Lower Right)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    [
      [480, 'Academic Head'],
      [760, 'School Administrator'],
    ].forEach(([sx, role]) => {
      ctx.beginPath();
      ctx.moveTo((sx as number) - 105, 622);
      ctx.lineTo((sx as number) + 105, 622);
      ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.font = '600 16px Georgia, serif';
      ctx.fillText(role as string, sx as number, 646);
    });

    ctx.textAlign = 'left';
  });
}

export function getBlueprintTexture(): THREE.CanvasTexture {
  return createCachedCanvas('blueprint-desk-v2', 768, 512, (ctx, w, h) => {
    ctx.fillStyle = '#0a192f';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    ctx.fillStyle = '#f472b6';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('ARCHITECTURE NOTES  [2026 — 2028]', 44, 66);

    const items = [
      '01  AI Integration Platform  —  Python / Rust / WASM',
      '02  3D Collaborative IDE     —  Three.js / WebRTC / CRDT',
      '03  Distributed Toolkit      —  Go / Kubernetes / gRPC',
      '04  Code Migration Engine    —  TypeScript / Tree-sitter',
    ];
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '500 20px monospace';
    items.forEach((line, i) => {
      const y = 138 + i * 82;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.strokeRect(42, y - 34, w - 84, 54);
      ctx.fillText(line, 58, y);
    });
  });
}

export function getCommsTexture(): THREE.CanvasTexture {
  return createCachedCanvas('comms-dock-v2', 512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#071318';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(45, 212, 191, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('BENJIE MAYBUENA', 34, 58);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('maybuena.work@gmail.com', 34, 120);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 18px monospace';
    ctx.fillText('github.com/maybuena29', 34, 168);
    ctx.fillText('maybuena-portfolio.netlify.app', 34, 206);

    ctx.fillStyle = '#134e4a';
    ctx.beginPath();
    ctx.roundRect(34, 240, 175, 36, 8);
    ctx.fill();
    ctx.fillStyle = '#5eead4';
    ctx.font = '600 15px monospace';
    ctx.fillText('maybuena-cv.pdf', 52, 263);
  });
}

export function getDeskTabletTexture(): THREE.CanvasTexture {
  return createCachedCanvas('desk-tablet-v1', 256, 180, (ctx, w, h) => {
    ctx.fillStyle = '#09111e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('zxc.dev', 18, 34);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 12px sans-serif';
    ctx.fillText('Full Stack Web Developer', 18, 58);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(18, 78, w - 36, 36, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(18, 124, w - 36, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#34d399';
    ctx.font = '600 11px monospace';
    ctx.fillText('Laravel • PHP • React • MySQL', 28, 100);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('ThinkBIT Solutions', 28, 146);
  });
}

/**
 * Seamless dark walnut hardwood plank floor texture + subtle roughness variation.
 */
export function getWoodFloorTexture(isNight: boolean): THREE.CanvasTexture {
  const key = isNight ? 'wood-floor-warm-night' : 'wood-floor-warm-day';
  const tex = createCachedCanvas(key, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = isNight ? '#5c412b' : '#9c714c';
    ctx.fillRect(0, 0, w, h);

    const rows = 8;
    const rowH = h / rows;

    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      const offset = (r % 2) * (w * 0.35);
      for (let c = -1; c < 3; c++) {
        const x = c * (w * 0.5) + offset;
        const pw = w * 0.5;
        const shade = ((r * 7 + c * 13) % 5) - 2;
        ctx.fillStyle = isNight
          ? `rgb(${92 + shade * 5}, ${64 + shade * 4}, ${42 + shade * 3})`
          : `rgb(${156 + shade * 6}, ${114 + shade * 5}, ${76 + shade * 4})`;
        ctx.fillRect(x + 1, y + 1, pw - 2, rowH - 2);

        ctx.strokeStyle = isNight ? 'rgba(32, 20, 12, 0.24)' : 'rgba(72, 46, 28, 0.16)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 10; g++) {
          const gy = y + 4 + ((g * 6.1) % (rowH - 8));
          ctx.beginPath();
          ctx.moveTo(x + 2, gy);
          ctx.bezierCurveTo(
            x + pw * 0.33,
            gy + (g % 2 === 0 ? 2 : -2),
            x + pw * 0.66,
            gy + (g % 2 === 0 ? -2 : 2),
            x + pw - 2,
            gy
          );
          ctx.stroke();
        }
      }

      ctx.fillStyle = isNight ? 'rgba(20, 12, 6, 0.45)' : 'rgba(55, 36, 22, 0.28)';
      ctx.fillRect(0, y, w, 1.5);
    }
  });

  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.2);
  return tex;
}

/**
 * Warm taupe/charcoal textured rug matching the reference studio floor rug.
 */
export function getWovenRugTexture(isNight: boolean): THREE.CanvasTexture {
  const key = isNight ? 'woven-rug-ref-night' : 'woven-rug-ref-day';
  const tex = createCachedCanvas(key, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = isNight ? '#585143' : '#a89f8d';
    ctx.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 3) {
      for (let x = 0; x < w; x += 3) {
        const checker = ((x + y) / 3) % 2 === 0;
        ctx.fillStyle = checker
          ? 'rgba(255,255,255,0.04)'
          : 'rgba(0,0,0,0.06)';
        ctx.fillRect(x, y, 2, 2);
      }
    }

    ctx.strokeStyle = isNight ? 'rgba(28, 25, 23, 0.35)' : 'rgba(68, 64, 60, 0.28)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  });

  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function getGanLogoTexture(): THREE.CanvasTexture {
  return createCachedCanvas('gan-cap-v1', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Blue hexagonal GAN-style emblem
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 7;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.18);
    ctx.lineTo(w * 0.8, h * 0.35);
    ctx.lineTo(w * 0.8, h * 0.68);
    ctx.lineTo(w * 0.5, h * 0.84);
    ctx.lineTo(w * 0.2, h * 0.68);
    ctx.lineTo(w * 0.2, h * 0.35);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = '#2563eb';
    ctx.font = '900 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GAN', w * 0.5, h * 0.52);
  });
}

export function getPegboardTexture(): THREE.CanvasTexture {
  return createCachedCanvas('pegboard-v1', 256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#94a3b8';
    for (let y = 18; y < h - 12; y += 22) {
      for (let x = 18; x < w - 12; x += 22) {
        ctx.beginPath();
        ctx.roundRect(x - 2, y - 5, 4, 10, 2);
        ctx.fill();
      }
    }
  });
}

export function getSchematicPosterTexture(
  key: string,
  title: string,
  lines: string[]
): THREE.CanvasTexture {
  return createCachedCanvas(`poster-${key}`, 320, 440, (ctx, w, h) => {
    ctx.fillStyle = '#0d1118';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, w - 32, h - 32);

    // Fine technical wireframe diagram
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(w / 2, 165, 76, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, 165, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(w / 2 - 54, 111, 108, 108);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(title, 30, 56);

    ctx.fillStyle = '#64748b';
    ctx.font = '500 13px monospace';
    lines.forEach((l, i) => {
      ctx.fillText(l, 30, 290 + i * 26);
    });
  });
}

/**
 * Matte architectural plaster / painted drywall texture.
 */
export function getPlasterWallTexture(isNight: boolean): THREE.CanvasTexture {
  const key = isNight ? 'plaster-wall-night' : 'plaster-wall-day';
  const tex = createCachedCanvas(key, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = isNight ? '#1e2430' : '#e5e7eb';
    ctx.fillRect(0, 0, w, h);

    // Fine organic plaster speckle
    for (let i = 0; i < 1800; i++) {
      const x = (i * 73) % w;
      const y = (i * 137) % h;
      ctx.fillStyle =
        i % 2 === 0
          ? isNight
            ? 'rgba(255,255,255,0.018)'
            : 'rgba(255,255,255,0.18)'
          : isNight
            ? 'rgba(0,0,0,0.05)'
            : 'rgba(0,0,0,0.03)';
      ctx.fillRect(x, y, 2, 2);
    }
  });

  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Realistic night/day city skyline backdrop with lit apartment & office windows.
 */
export function getCitySkylineTexture(isNight: boolean): THREE.CanvasTexture {
  const key = isNight ? 'city-sky-night' : 'city-sky-day';
  return createCachedCanvas(key, 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (isNight) {
      sky.addColorStop(0, '#070b16');
      sky.addColorStop(0.65, '#0f172a');
      sky.addColorStop(1, '#1e293b');
    } else {
      sky.addColorStop(0, '#60a5fa');
      sky.addColorStop(0.65, '#93c5fd');
      sky.addColorStop(1, '#dbeafe');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Distant haze / glow
    if (isNight) {
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.85, 20, w * 0.5, h * 0.85, 480);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    }

    const buildings = [
      { x: 20, bw: 95, bh: 260 },
      { x: 105, bw: 120, bh: 340 },
      { x: 215, bw: 85, bh: 220 },
      { x: 295, bw: 140, bh: 390 },
      { x: 430, bw: 110, bh: 285 },
      { x: 535, bw: 135, bh: 410 },
      { x: 665, bw: 95, bh: 250 },
      { x: 755, bw: 125, bh: 350 },
      { x: 875, bw: 130, bh: 295 },
    ];

    buildings.forEach((b, idx) => {
      const top = h - b.bh;
      ctx.fillStyle = isNight
        ? idx % 2 === 0
          ? '#0b1120'
          : '#0f172a'
        : idx % 2 === 0
          ? '#64748b'
          : '#475569';
      ctx.fillRect(b.x, top, b.bw, b.bh);

      // Small architectural windows
      for (let wy = top + 18; wy < h - 20; wy += 18) {
        for (let wx = b.x + 12; wx < b.x + b.bw - 14; wx += 16) {
          const seed = (wx * 13 + wy * 7 + idx * 31) % 19;
          if (isNight) {
            if (seed < 5) {
              ctx.fillStyle = seed === 0 ? '#bae6fd' : '#fde68a';
              ctx.globalAlpha = 0.55 + (seed % 3) * 0.15;
              ctx.fillRect(wx, wy, 7, 9);
            }
          } else {
            ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
            ctx.fillRect(wx, wy, 7, 9);
          }
        }
      }
      ctx.globalAlpha = 1;
    });
  });
}

/**
 * Dynamic browser-time + weather window sky & realistic glowing cityscape backdrop.
 */
export function getDynamicWindowSkyTexture(
  phase: SkyPhase,
  weather: WeatherType
): THREE.CanvasTexture {
  const key = `win-sky-v2-${phase}-${weather}`;
  return createCachedCanvas(key, 1024, 1024, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    const isOvercast =
      weather === 'rain' || weather === 'storm' || weather === 'snow' || weather === 'cloudy';

    if (phase === 'night') {
      grad.addColorStop(0, weather === 'storm' ? '#050811' : '#0a1020');
      grad.addColorStop(0.45, isOvercast ? '#182235' : '#11203d');
      grad.addColorStop(0.76, '#1e293b');
      grad.addColorStop(1, '#090d16');
    } else if (phase === 'dawn') {
      grad.addColorStop(0, isOvercast ? '#334155' : '#2e3f6e');
      grad.addColorStop(0.5, isOvercast ? '#64748b' : '#b46f89');
      grad.addColorStop(1, isOvercast ? '#94a3b8' : '#fdba74');
    } else if (phase === 'sunset') {
      grad.addColorStop(0, isOvercast ? '#1e293b' : '#1a2752');
      grad.addColorStop(0.5, isOvercast ? '#475569' : '#c05246');
      grad.addColorStop(1, isOvercast ? '#64748b' : '#f59e0b');
    } else {
      grad.addColorStop(0, isOvercast ? '#3f4f66' : '#1d4ed8');
      grad.addColorStop(0.55, isOvercast ? '#64748b' : '#60a5fa');
      grad.addColorStop(1, isOvercast ? '#94a3b8' : '#dbeafe');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Horizon warm/cyan atmospheric city haze
    const horizonGlow = ctx.createRadialGradient(w * 0.52, h * 0.68, 30, w * 0.52, h * 0.68, 520);
    horizonGlow.addColorStop(
      0,
      phase === 'night' ? 'rgba(234, 88, 12, 0.22)' : 'rgba(253, 224, 71, 0.22)'
    );
    horizonGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.14)');
    horizonGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, 0, w, h);

    // Dramatic streaked cloud bands
    const cloudAlpha = isOvercast ? 0.34 : 0.16;
    for (let i = 0; i < 16; i++) {
      const cy = 60 + i * 26;
      const cx = ((i * 173) % (w - 200)) + 100;
      const cw = 260 + (i % 4) * 95;
      const cGrad = ctx.createLinearGradient(cx - cw / 2, cy, cx + cw / 2, cy);
      cGrad.addColorStop(0, 'transparent');
      cGrad.addColorStop(
        0.5,
        phase === 'night'
          ? `rgba(148, 163, 184, ${cloudAlpha})`
          : `rgba(241, 245, 249, ${cloudAlpha + 0.12})`
      );
      cGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw / 2, 16 + (i % 3) * 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Moon / Stars or Sun
    if (phase === 'night' && weather !== 'storm' && weather !== 'rain') {
      ctx.fillStyle = '#e2e8f0';
      for (let i = 0; i < 60; i++) {
        const sx = (i * 131 + 29) % w;
        const sy = (i * 67 + 19) % (h * 0.42);
        ctx.globalAlpha = weather === 'sunny' ? 0.78 : 0.3;
        ctx.beginPath();
        ctx.arc(sx, sy, i % 6 === 0 ? 2 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (phase !== 'night' && weather === 'sunny') {
      const sunY = phase === 'day' ? h * 0.2 : h * 0.42;
      const sunRad = ctx.createRadialGradient(w * 0.74, sunY, 10, w * 0.74, sunY, 140);
      sunRad.addColorStop(0, '#fef9c3');
      sunRad.addColorStop(0.35, 'rgba(253, 224, 71, 0.48)');
      sunRad.addColorStop(1, 'transparent');
      ctx.fillStyle = sunRad;
      ctx.fillRect(0, 0, w, h);
    }

    // Distant Skyscraper Towers with Lit Rooftop Accents (Reference Image 2 look)
    const towers = [
      { x: 60, bw: 95, bh: 470, rim: '#38bdf8' },
      { x: 205, bw: 110, bh: 540, rim: '#f97316' },
      { x: 380, bw: 105, bh: 510, rim: '#38bdf8' },
      { x: 545, bw: 120, bh: 620, rim: '#7dd3fc' },
      { x: 720, bw: 95, bh: 440, rim: '#fb923c' },
      { x: 865, bw: 115, bh: 495, rim: '#38bdf8' },
    ];
    const litSky = phase === 'night' || phase === 'sunset' || phase === 'dawn';

    towers.forEach((t, idx) => {
      const top = h - t.bh;
      const bGrad = ctx.createLinearGradient(t.x, top, t.x + t.bw, top);
      bGrad.addColorStop(0, phase === 'night' ? '#0b1324' : '#334155');
      bGrad.addColorStop(0.65, phase === 'night' ? '#132038' : '#475569');
      bGrad.addColorStop(1, phase === 'night' ? '#070c17' : '#1e293b');
      ctx.fillStyle = bGrad;
      ctx.fillRect(t.x, top, t.bw, t.bh);

      // Glowing rooftop architectural rim
      if (litSky) {
        ctx.fillStyle = t.rim;
        ctx.fillRect(t.x + 4, top, t.bw - 8, 5);
      }

      // Vertical curtain-wall mullions
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1.5;
      for (let mx = t.x + 16; mx < t.x + t.bw; mx += 18) {
        ctx.beginPath();
        ctx.moveTo(mx, top + 12);
        ctx.lineTo(mx, h - 180);
        ctx.stroke();
      }

      // Lit tower office windows
      for (let wy = top + 24; wy < h - 190; wy += 22) {
        for (let wx = t.x + 12; wx < t.x + t.bw - 16; wx += 18) {
          const seed = (wx * 17 + wy * 11 + idx * 37) % 13;
          if (litSky && seed < 4) {
            ctx.fillStyle = seed === 0 ? '#7dd3fc' : '#fde68a';
            ctx.globalAlpha = 0.58;
            ctx.fillRect(wx, wy, 9, 10);
          }
        }
      }
      ctx.globalAlpha = 1;
    });

    // Dense lower urban city lights (amber / crimson / cyan bokeh specks)
    if (litSky) {
      for (let i = 0; i < 420; i++) {
        const lx = (i * 89 + 13) % w;
        const ly = h - 270 + ((i * 53 + 7) % 260);
        const mod = i % 7;
        ctx.fillStyle =
          mod === 0 ? '#38bdf8' : mod < 3 ? '#fb923c' : mod < 5 ? '#fde047' : '#ef4444';
        ctx.globalAlpha = 0.45 + (i % 4) * 0.14;
        ctx.fillRect(lx, ly, 4 + (i % 3), 3 + (i % 2));
      }
      ctx.globalAlpha = 1;
    }
  });
}

/**
 * Rain-streaked glass texture overlay (Reference Image 3 vertical condensation streaks).
 */
export function getWindowRainGlassTexture(): THREE.CanvasTexture {
  return createCachedCanvas('win-rain-glass-v1', 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 190; i++) {
      const x = (i * 73 + 19) % w;
      const y = (i * 113 + 31) % h;
      const len = 18 + (i % 5) * 14;
      const grad = ctx.createLinearGradient(x, y, x, y + len);
      grad.addColorStop(0, 'rgba(186, 230, 253, 0.02)');
      grad.addColorStop(0.8, 'rgba(224, 242, 254, 0.35)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.55)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = i % 4 === 0 ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (i % 3 === 0 ? 1.5 : 0), y + len);
      ctx.stroke();
    }
  });
}

/**
 * Black & Gold Racing Gaming Chair backrest + cushion pattern (Reference Image 5).
 */
export function getGamingChairBackTexture(): THREE.CanvasTexture {
  return createCachedCanvas('gaming-chair-back-v1', 512, 768, (ctx, w, h) => {
    ctx.fillStyle = '#14151a';
    ctx.fillRect(0, 0, w, h);

    // Yellow/Gold angled flame side wing accents
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.25);
    ctx.lineTo(w * 0.22, h * 0.38);
    ctx.lineTo(w * 0.14, h * 0.65);
    ctx.lineTo(w * 0.26, h * 0.85);
    ctx.lineTo(0, h * 0.92);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, h * 0.25);
    ctx.lineTo(w * 0.78, h * 0.38);
    ctx.lineTo(w * 0.86, h * 0.65);
    ctx.lineTo(w * 0.74, h * 0.85);
    ctx.lineTo(w, h * 0.92);
    ctx.closePath();
    ctx.fill();

    // Inner orange-gold flame highlights
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.35);
    ctx.lineTo(w * 0.14, h * 0.48);
    ctx.lineTo(w * 0.08, h * 0.75);
    ctx.lineTo(0, h * 0.82);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, h * 0.35);
    ctx.lineTo(w * 0.86, h * 0.48);
    ctx.lineTo(w * 0.92, h * 0.75);
    ctx.lineTo(w, h * 0.82);
    ctx.closePath();
    ctx.fill();

    // Center Gold Vertical Seam Line
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.16);
    ctx.lineTo(w * 0.5, h * 0.88);
    ctx.stroke();

    // Six Gold Magatama Commas across upper chest
    const magatamaPts = [
      [w * 0.3, h * 0.26],
      [w * 0.37, h * 0.24],
      [w * 0.44, h * 0.23],
      [w * 0.56, h * 0.23],
      [w * 0.63, h * 0.24],
      [w * 0.7, h * 0.26],
    ];
    ctx.fillStyle = '#eab308';
    magatamaPts.forEach(([mx, my], idx) => {
      ctx.beginPath();
      ctx.arc(mx, my, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(mx + (idx < 3 ? 6 : -6), my + 4);
      ctx.quadraticCurveTo(mx, my + 22, mx - (idx < 3 ? 8 : -8), my + 16);
      ctx.lineTo(mx, my + 6);
      ctx.fill();
    });
  });
}
