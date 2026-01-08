import React, { useMemo } from 'react';
import { Treemap, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import type { BookStats } from '../../types/book';

interface BooksByNationalityChartProps {
  stats: BookStats;
}

const COLORS = [
  '#8884d8'

];

const GAP = 4;
const BORDER_RADIUS = 8;

const createCustomTreemapContent = (data: Array<{ name: string; value: number; fill: string }>) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (props: any): React.ReactElement => {
    // Recharts passes the node directly as props
    const node = props;
    const x = node.x || 0;
    const y = node.y || 0;
    const width = node.width || 0;
    const height = node.height || 0;
    const name = node.name || '';
    const value = node.value || 0;
    
    // Get fill color from data by matching name
    const dataEntry = data.find((d) => d.name === name);
    const fill = dataEntry?.fill || node.fill || COLORS[0];
    
    const hasChildren = node.children && node.children.length > 0;
    
    // If this is a parent node (has children) or too small, return empty element
    if (hasChildren || width < 60 || height < 40) {
      return <g />;
    }

    // Apply gap by reducing dimensions
    const adjustedX = x + GAP / 2;
    const adjustedY = y + GAP / 2;
    const adjustedWidth = width - GAP;
    const adjustedHeight = height - GAP;

    const centerX = adjustedX + adjustedWidth / 2;
    const centerY = adjustedY + adjustedHeight / 2;

    // Create rounded rectangle path
    const rx = Math.min(BORDER_RADIUS, adjustedWidth / 2);
    const ry = Math.min(BORDER_RADIUS, adjustedHeight / 2);
    
    const path = `
      M ${adjustedX + rx},${adjustedY}
      L ${adjustedX + adjustedWidth - rx},${adjustedY}
      A ${rx},${ry} 0 0 1 ${adjustedX + adjustedWidth},${adjustedY + ry}
      L ${adjustedX + adjustedWidth},${adjustedY + adjustedHeight - ry}
      A ${rx},${ry} 0 0 1 ${adjustedX + adjustedWidth - rx},${adjustedY + adjustedHeight}
      L ${adjustedX + rx},${adjustedY + adjustedHeight}
      A ${rx},${ry} 0 0 1 ${adjustedX},${adjustedY + adjustedHeight - ry}
      L ${adjustedX},${adjustedY + ry}
      A ${rx},${ry} 0 0 1 ${adjustedX + rx},${adjustedY}
      Z
    `;

    // Helper function to break text into lines that fit
    const breakTextIntoLines = (text: string, maxWidth: number, fontSize: number): string[] => {
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';

      // Approximate character width (fontSize * 0.6 is a rough estimate for average character width)
      const charWidth = fontSize * 0.6;
      
      words.forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const testWidth = testLine.length * charWidth;
        
        if (testWidth <= maxWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) {
            lines.push(currentLine);
          }
          // If a single word is too long, break it
          if (word.length * charWidth > maxWidth) {
            // Split long word (rough approximation)
            const charsPerLine = Math.floor(maxWidth / charWidth);
            for (let i = 0; i < word.length; i += charsPerLine) {
              lines.push(word.substring(i, i + charsPerLine));
            }
            currentLine = '';
          } else {
            currentLine = word;
          }
        }
      });
      
      if (currentLine) {
        lines.push(currentLine);
      }
      
      return lines.length > 0 ? lines : [text];
    };

    const maxTextWidth = adjustedWidth * 0.9; // Leave 10% padding
    const nameLines = breakTextIntoLines(name, maxTextWidth, 14);
    const maxLines = Math.floor(adjustedHeight / 24); // Each line needs ~24px height
    const displayLines = nameLines.slice(0, maxLines);
    
    const lineHeight = 18;
    const totalTextHeight = displayLines.length * lineHeight + 20; // 20px for value
    const textStartY = centerY - totalTextHeight / 2 + lineHeight / 2;

    return (
      <g>
        {/* Rounded rectangle with gap */}
        <path
          d={path}
          fill={fill}
          stroke="none"
        />
        {/* Country name - multiple lines if needed */}
        <text
          x={centerX}
          y={textStartY}
          textAnchor="middle"
          fill="white"
          fontSize={14}
          fontWeight={600}
        >
          {displayLines.map((line, index) => (
            <tspan
              key={index}
              x={centerX}
              dy={index === 0 ? 0 : lineHeight}
            >
              {line}
            </tspan>
          ))}
        </text>
        {/* Value with spacing */}
        <text
          x={centerX}
          y={textStartY + displayLines.length * lineHeight + 8}
          textAnchor="middle"
          fill="white"
          fontSize={12}
          fontWeight={500}
        >
          {value}
        </text>
      </g>
    );
  };
};

export const BooksByNationalityChart: React.FC<BooksByNationalityChartProps> = ({ stats }) => {
  const data = useMemo(() => {
    return Object.entries(stats.booksByNationality)
      .map(([country, count], index) => ({
        name: country,
        value: count,
        fill: COLORS[index % COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [stats.booksByNationality]);

  const customContent = useMemo(() => createCustomTreemapContent(data), [data]);

  if (data.length === 0) {
    return <div className="chart-empty">Nenhum dado disponível</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <Treemap
        data={data}
        dataKey="value"
        stroke="none"
        nameKey="name"
        fill="#3291B6"
        content={customContent}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.fill} stroke="none" />
        ))}
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #e5e5e5', 
            borderRadius: '8px'
          }}
          formatter={(value: number | undefined) => [value ?? 0, 'Livros']}
        />
      </Treemap>
    </ResponsiveContainer>
  );
};

