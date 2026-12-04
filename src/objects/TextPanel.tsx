import type { ThreeElements } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

export interface TextLine {
  text: string;
  /** Height of the lettering in world units. */
  size: number;
  color?: string;
  /** Extra space between letters, as a fraction of the size. */
  tracking?: number;
  weight?: number;
  /** Break long text over several lines. */
  wrap?: boolean;
}

type TextPanelProps = ThreeElements['mesh'] & {
  width: number;
  height: number;
  lines: TextLine[];
  align?: 'left' | 'center';
  /** Pixels per world unit: raise it for small text read up close. */
  resolution?: number;
};

const FONT = '"Space Grotesk Variable", sans-serif';

/**
 * Text drawn onto a canvas with the bundled font and shown on a plane, so signs need no
 * downloaded font or image. `lines` should be a stable reference.
 */
export function TextPanel({ width, height, lines, align = 'center', resolution = 160, ...props }: TextPanelProps) {
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    document.fonts.load(`700 40px ${FONT}`).finally(() => setFontReady(true));
  }, []);

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    const context = canvas.getContext('2d')!;
    context.textAlign = align;
    context.textBaseline = 'middle';

    const gap = 0.35;
    const maxWidth = canvas.width * 0.96;
    const applyStyle = ({ size, weight = 600, tracking = 0 }: TextLine) => {
      context.font = `${weight} ${size * resolution}px ${FONT}`;
      context.letterSpacing = `${tracking * size * resolution}px`;
    };

    // Turn each entry into the rows that will actually be drawn.
    const rows = lines.flatMap((line) => {
      if (!line.wrap) return [line];
      applyStyle(line);
      const wrapped: string[] = [''];
      for (const word of line.text.split(' ')) {
        const last = wrapped[wrapped.length - 1]!;
        const candidate = last ? `${last} ${word}` : word;
        if (last && context.measureText(candidate).width > maxWidth) wrapped.push(word);
        else wrapped[wrapped.length - 1] = candidate;
      }
      return wrapped.map((text) => ({ ...line, text }));
    });

    const total = rows.reduce((sum, row) => sum + row.size * (1 + gap), 0);
    let y = (height - total) / 2;
    const x = align === 'left' ? canvas.width * 0.02 : canvas.width / 2;

    for (const row of rows) {
      const { text, size, color = '#ffffff' } = row;
      applyStyle(row);
      context.fillStyle = color;
      context.shadowColor = color;
      // A glow suits large lettering but blurs small text.
      context.shadowBlur = size > 0.15 ? size * resolution * 0.18 : 0;
      y += (size * (1 + gap)) / 2;
      // The last argument squeezes rows that would otherwise overflow the panel.
      context.fillText(text, x, y * resolution, maxWidth);
      y += (size * (1 + gap)) / 2;
    }

    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    result.anisotropy = 8;
    return result;
    // fontReady is a dependency so the sign is redrawn once the font arrives.
  }, [width, height, lines, align, resolution, fontReady]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh {...props}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
