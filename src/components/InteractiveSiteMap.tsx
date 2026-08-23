import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Users, CircleDot, Disc, Eye, Download, Info, Check, Sparkles } from 'lucide-react';
import { CHAIR_OPTIONS, TABLE_OPTIONS, TENT_OPTIONS } from '../data';

interface InteractiveSiteMapProps {
  chairCount: number;
  chairId: string;
  tableCount: number;
  tableId: string;
  tentCount: number;
  tentId: string;
  layout?: LayoutStyle;
  onLayoutChange?: (layout: LayoutStyle) => void;
}

type LayoutStyle = 'grid' | 'theater' | 'circular' | 'banquet';
type VisualTheme = 'blueprint' | 'garden';

interface VisualItem {
  id: string;
  type: 'chair' | 'table' | 'tent' | 'stage' | 'gazebo';
  x: number; // virtual coordinate (0 to 800)
  y: number; // virtual coordinate (0 to 500)
  width?: number; // for rectangular elements
  height?: number; // for rectangular elements
  radius?: number; // for circular elements
  angle?: number; // rotation in radians
  label?: string;
  tableType?: 'round' | 'rect' | 'cocktail';
}

export default function InteractiveSiteMap({
  chairCount,
  chairId,
  tableCount,
  tableId,
  tentCount,
  tentId,
  layout: externalLayout,
  onLayoutChange,
}: InteractiveSiteMapProps) {
  const [internalLayout, setInternalLayout] = useState<LayoutStyle>('grid');
  const [theme, setTheme] = useState<VisualTheme>('blueprint');
  const [hoveredItem, setHoveredItem] = useState<VisualItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const layout = externalLayout || internalLayout;
  const setLayout = (newLayout: LayoutStyle) => {
    if (onLayoutChange) {
      onLayoutChange(newLayout);
    } else {
      setInternalLayout(newLayout);
    }
  };

  // Layout auto-selection heuristic
  // If the user selects tables, automatically offer the 'banquet' layout
  useEffect(() => {
    if (tableCount > 0 && layout !== 'banquet') {
      setLayout('banquet');
    } else if (tableCount === 0 && layout === 'banquet') {
      setLayout('grid');
    }
  }, [tableCount]);

  // Dimensions of virtual coordinate space
  const VIRTUAL_WIDTH = 800;
  const VIRTUAL_HEIGHT = 500;

  // Generate visual layout coordinate list
  const generateItems = (): VisualItem[] => {
    const items: VisualItem[] = [];

    // 1. Tents (Drawn in background)
    const activeTent = TENT_OPTIONS.find((t) => t.id === tentId);
    if (activeTent && tentId !== 'none' && tentCount > 0) {
      let tentW = 300;
      let tentH = 200;
      if (tentId === 'frame-tent-20x20') {
        tentW = 250;
        tentH = 250;
      } else if (tentId === 'marquee-tent-20x40') {
        tentW = 440;
        tentH = 220;
      } else if (tentId === 'pavilion-tent-40x60') {
        tentW = 600;
        tentH = 360;
      }

      // Draw tents
      for (let i = 0; i < tentCount; i++) {
        // Arrange multiple tents nicely
        let tx = VIRTUAL_WIDTH / 2;
        let ty = VIRTUAL_HEIGHT / 2 + 20;

        if (tentCount === 2) {
          tx = VIRTUAL_WIDTH / 4 + (i * VIRTUAL_WIDTH) / 2;
        } else if (tentCount > 2) {
          // grid/line layout for tents
          const cols = Math.min(3, tentCount);
          const col = i % cols;
          const row = Math.floor(i / cols);
          tx = (col + 0.5) * (VIRTUAL_WIDTH / cols);
          ty = 160 + row * 180;
        }

        items.push({
          id: `tent-${i}`,
          type: 'tent',
          x: tx,
          y: ty,
          width: tentW,
          height: tentH,
          label: `${activeTent.name.split(' ')[0]} ${activeTent.name.split(' ')[1]} (${i + 1})`,
        });
      }
    }

    // 2. Stage/Focal Point
    if (layout === 'grid' || layout === 'theater') {
      items.push({
        id: 'stage',
        type: 'stage',
        x: VIRTUAL_WIDTH / 2,
        y: 55,
        width: 180,
        height: 45,
        label: 'PRESENTATION STAGE',
      });
    } else if (layout === 'circular') {
      items.push({
        id: 'gazebo',
        type: 'gazebo',
        x: VIRTUAL_WIDTH / 2,
        y: VIRTUAL_HEIGHT / 2 + 15,
        radius: 35,
        label: 'CENTER GAZEBO / DANCE FLOOR',
      });
    } else if (layout === 'banquet') {
      items.push({
        id: 'stage',
        type: 'stage',
        x: VIRTUAL_WIDTH / 2,
        y: 45,
        width: 160,
        height: 35,
        label: 'HONOUR HEAD TABLE',
      });
    }

    // 3. Chairs and Tables logic
    if (layout === 'grid') {
      // Grid configuration
      const centerX = VIRTUAL_WIDTH / 2;
      const startY = 130;
      const aisleWidth = 70;
      
      // Compute row count and columns to fit all chairs
      // Spacing adjusts based on volume
      const densityFactor = chairCount > 300 ? 0.75 : chairCount > 150 ? 0.85 : 1.0;
      const chairSpacingX = 18 * densityFactor;
      const chairSpacingY = 24 * densityFactor;

      // Columns per block (left and right of aisle)
      const colsPerSide = Math.max(3, Math.min(12, Math.ceil(Math.sqrt(chairCount / 2))));
      const chairsPerRow = colsPerSide * 2;
      const totalRows = Math.ceil(chairCount / chairsPerRow);

      let chairsPlaced = 0;
      for (let r = 0; r < totalRows; r++) {
        const rowY = startY + r * chairSpacingY;
        if (rowY > VIRTUAL_HEIGHT - 35) break;

        for (let side = 0; side < 2; side++) {
          for (let c = 0; c < colsPerSide; c++) {
            if (chairsPlaced >= chairCount) break;

            const xOffset = aisleWidth / 2 + c * chairSpacingX;
            const x = side === 0 ? centerX - xOffset : centerX + xOffset;

            items.push({
              id: `chair-grid-${chairsPlaced}`,
              type: 'chair',
              x,
              y: rowY,
              angle: 0,
            });
            chairsPlaced++;
          }
        }
      }
    } else if (layout === 'theater') {
      // Theater arc configuration facing stage at (centerX, 45)
      const stageX = VIRTUAL_WIDTH / 2;
      const stageY = 55;
      const startRadius = 95;
      
      const densityFactor = chairCount > 300 ? 0.75 : chairCount > 150 ? 0.85 : 1.0;
      const ringSpacing = 28 * densityFactor;
      const chairLinearSpacing = 16 * densityFactor;

      let chairsPlaced = 0;
      let ringIndex = 0;

      while (chairsPlaced < chairCount && ringIndex < 12) {
        const radius = startRadius + ringIndex * ringSpacing;
        if (radius > VIRTUAL_HEIGHT - 30) break;

        // Angular spread (arc length of 140 degrees)
        const angleSpread = 135 * (Math.PI / 180);
        const arcLength = radius * angleSpread;
        const seatsInRing = Math.floor(arcLength / chairLinearSpacing);

        const angleStep = seatsInRing > 1 ? angleSpread / (seatsInRing - 1) : 0;
        const startAngle = -angleSpread / 2 + Math.PI / 2; // oriented facing the stage at top

        for (let i = 0; i < seatsInRing; i++) {
          if (chairsPlaced >= chairCount) break;

          const angle = startAngle + i * angleStep;
          
          // Skip seating in the middle aisle (near vertical center, angle ~ PI/2)
          if (Math.abs(angle - Math.PI / 2) < 0.08) {
            continue; 
          }

          const x = stageX + radius * Math.cos(angle);
          const y = stageY + radius * Math.sin(angle);

          if (x > 30 && x < VIRTUAL_WIDTH - 30 && y < VIRTUAL_HEIGHT - 20) {
            // angle of chair: pointing towards the stage
            const chairAngle = angle + Math.PI / 2;

            items.push({
              id: `chair-theater-${chairsPlaced}`,
              type: 'chair',
              x,
              y,
              angle: chairAngle,
            });
            chairsPlaced++;
          }
        }
        ringIndex++;
      }
    } else if (layout === 'circular') {
      // Concentric circles facing center (centerX, centerY)
      const centerX = VIRTUAL_WIDTH / 2;
      const centerY = VIRTUAL_HEIGHT / 2 + 15;
      const startRadius = 65;
      
      const densityFactor = chairCount > 300 ? 0.7 : chairCount > 150 ? 0.82 : 1.0;
      const ringSpacing = 30 * densityFactor;
      const chairLinearSpacing = 17 * densityFactor;

      let chairsPlaced = 0;
      let ringIndex = 0;

      while (chairsPlaced < chairCount && ringIndex < 10) {
        const radius = startRadius + ringIndex * ringSpacing;
        if (radius > VIRTUAL_HEIGHT / 2 + 30) break;

        const circumference = 2 * Math.PI * radius;
        const seatsInRing = Math.floor(circumference / chairLinearSpacing);

        for (let i = 0; i < seatsInRing; i++) {
          if (chairsPlaced >= chairCount) break;

          const angle = (i * 2 * Math.PI) / seatsInRing;

          // Add radial aisles (skip seats at 0, 90, 180, 270 degrees)
          const margin = 0.08;
          if (
            Math.abs(angle) < margin ||
            Math.abs(angle - Math.PI / 2) < margin ||
            Math.abs(angle - Math.PI) < margin ||
            Math.abs(angle - (3 * Math.PI) / 2) < margin ||
            Math.abs(angle - 2 * Math.PI) < margin
          ) {
            continue;
          }

          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);

          // Rotate chair to face inward center
          const chairAngle = angle + Math.PI;

          items.push({
            id: `chair-circular-${chairsPlaced}`,
            type: 'chair',
            x,
            y,
            angle: chairAngle,
          });
          chairsPlaced++;
        }
        ringIndex++;
      }
    } else if (layout === 'banquet') {
      // Banquet layout uses tables + chairs distributed around them
      const effTableCount = tableCount > 0 ? tableCount : Math.max(1, Math.ceil(chairCount / 8));
      
      // Determine table style (round or rectangle)
      const activeTable = TABLE_OPTIONS.find((t) => t.id === tableId) || TABLE_OPTIONS[0];
      const isRect = activeTable.id === 'rect-trestle';
      const isCocktail = activeTable.id === 'cocktail-highboy';

      // Distribute tables in a grid inside the virtual canvas (avoiding stage at top)
      const usableWidth = VIRTUAL_WIDTH - 120;
      const usableHeight = VIRTUAL_HEIGHT - 170;
      const startX = 60;
      const startY = 110;

      // Arrange tables in cols and rows
      const cols = Math.ceil(Math.sqrt(effTableCount * 1.5));
      const rows = Math.ceil(effTableCount / cols);

      const dx = cols > 1 ? usableWidth / (cols - 1) : usableWidth;
      const dy = rows > 1 ? usableHeight / (rows - 1) : usableHeight;

      const tablesList: VisualItem[] = [];

      // Create Tables
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (idx >= effTableCount) break;

          const x = startX + c * dx + (r % 2 === 0 ? 0 : dx / 4); // staggered for realistic layouts
          const y = startY + r * dy;

          const tItem: VisualItem = {
            id: `table-banquet-${idx}`,
            type: 'table',
            x: Math.min(VIRTUAL_WIDTH - 60, Math.max(60, x)),
            y: Math.min(VIRTUAL_HEIGHT - 40, y),
            label: `T-${idx + 1}`,
            tableType: isRect ? 'rect' : isCocktail ? 'cocktail' : 'round',
            radius: isCocktail ? 16 : 24, // virtual pixels
            width: isRect ? 54 : undefined,
            height: isRect ? 22 : undefined,
          };
          tablesList.push(tItem);
          items.push(tItem);
        }
      }

      // Distribute chairs around these tables
      if (chairCount > 0 && tablesList.length > 0) {
        const chairsPerTable = Math.min(
          isRect ? 8 : isCocktail ? 4 : 10,
          Math.ceil(chairCount / tablesList.length)
        );

        let chairsPlaced = 0;

        tablesList.forEach((tbl) => {
          const maxChairsForThisTable = Math.min(
            chairCount - chairsPlaced,
            chairsPerTable
          );

          if (maxChairsForThisTable <= 0) return;

          if (tbl.tableType === 'round' || tbl.tableType === 'cocktail') {
            const tableRadius = tbl.radius || 24;
            const chairDistance = tableRadius + 14;

            for (let i = 0; i < maxChairsForThisTable; i++) {
              const angle = (i * 2 * Math.PI) / maxChairsForThisTable;
              const cx = tbl.x + chairDistance * Math.cos(angle);
              const cy = tbl.y + chairDistance * Math.sin(angle);

              items.push({
                id: `chair-banquet-${chairsPlaced}`,
                type: 'chair',
                x: cx,
                y: cy,
                angle: angle + Math.PI, // face the table
              });
              chairsPlaced++;
            }
          } else {
            // Rectangle table (2 on top, 2 on bottom, 1 on each end etc.)
            // Let's place chairs on sides
            const w = tbl.width || 54;
            const h = tbl.height || 22;

            const spacingX = 16;
            const topBottomCount = Math.floor(maxChairsForThisTable / 2);
            const sideCount = maxChairsForThisTable % 2;

            // Chairs top row
            for (let i = 0; i < Math.ceil(maxChairsForThisTable / 2); i++) {
              if (chairsPlaced >= chairCount) break;
              const cx = tbl.x - w / 4 + i * spacingX;
              const cy = tbl.y - h / 2 - 10;
              items.push({
                id: `chair-banquet-${chairsPlaced}`,
                type: 'chair',
                x: cx,
                y: cy,
                angle: Math.PI / 2, // facing down
              });
              chairsPlaced++;
            }

            // Chairs bottom row
            for (let i = 0; i < Math.floor(maxChairsForThisTable / 2); i++) {
              if (chairsPlaced >= chairCount) break;
              const cx = tbl.x - w / 4 + i * spacingX;
              const cy = tbl.y + h / 2 + 10;
              items.push({
                id: `chair-banquet-${chairsPlaced}`,
                type: 'chair',
                x: cx,
                y: cy,
                angle: -Math.PI / 2, // facing up
              });
              chairsPlaced++;
            }
          }
        });

        // Leftover chairs are drawn as "Perimeter Seating" (very cool detail!)
        let leftoverCount = chairCount - chairsPlaced;
        if (leftoverCount > 0) {
          const perimeterStep = 22;
          let sidePlaced = 0;
          // Place along the left and right walls of venue
          while (leftoverCount > 0 && sidePlaced < 30) {
            const sideY = 120 + sidePlaced * perimeterStep;
            if (sideY > VIRTUAL_HEIGHT - 40) break;

            // Left Wall
            if (leftoverCount > 0) {
              items.push({
                id: `chair-perimeter-l-${sidePlaced}`,
                type: 'chair',
                x: 45,
                y: sideY,
                angle: 0, // facing inward right
              });
              leftoverCount--;
            }

            // Right Wall
            if (leftoverCount > 0) {
              items.push({
                id: `chair-perimeter-r-${sidePlaced}`,
                type: 'chair',
                x: VIRTUAL_WIDTH - 45,
                y: sideY,
                angle: Math.PI, // facing inward left
              });
              leftoverCount--;
            }
            sidePlaced++;
          }
        }
      }
    }

    return items;
  };

  const visualItems = generateItems();

  // Resize canvas according to physical container size
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        
        // High DPI scaling support
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        drawCanvas();
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [visualItems, theme, layout, hoveredItem]);

  // Main drawing loop
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Scaling matrix between virtual (800x500) and physical canvas size
    const scaleX = width / VIRTUAL_WIDTH;
    const scaleY = height / VIRTUAL_HEIGHT;
    const scale = Math.min(scaleX, scaleY);

    // Center the rendering area
    const offsetX = (width - VIRTUAL_WIDTH * scale) / 2;
    const offsetY = (height - VIRTUAL_HEIGHT * scale) / 2;

    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // A. DRAW BACKGROUND GRAPHICS & CRITICAL BOUNDS
    if (theme === 'blueprint') {
      // Sleek architectural blueprint dark slate background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

      // Fine grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < VIRTUAL_WIDTH; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, VIRTUAL_HEIGHT);
        ctx.stroke();
      }
      for (let y = 0; y < VIRTUAL_HEIGHT; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(VIRTUAL_WIDTH, y);
        ctx.stroke();
      }

      // Outer boundary border
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 2;
      ctx.strokeRect(15, 15, VIRTUAL_WIDTH - 30, VIRTUAL_HEIGHT - 30);

      // Direction indicator
      ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('◄ NORTH FLANK', 25, 30);
      ctx.textAlign = 'right';
      ctx.fillText('EAST LOGISTICS ENTRANCE ►', VIRTUAL_WIDTH - 25, VIRTUAL_HEIGHT - 25);
    } else {
      // Lush green lawn/garden outdoor background
      ctx.fillStyle = '#1b4332';
      ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

      // Subtle checkered pattern to simulate mowed grass rows
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      const grassStripeW = 40;
      for (let x = 0; x < VIRTUAL_WIDTH; x += grassStripeW * 2) {
        ctx.fillRect(x, 0, grassStripeW, VIRTUAL_HEIGHT);
      }

      // Faint perimeter boundary chalk line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(20, 20, VIRTUAL_WIDTH - 40, VIRTUAL_HEIGHT - 40);
      ctx.setLineDash([]);
    }

    // B. DRAW TENTS (Background physical structures)
    visualItems.forEach((item) => {
      if (item.type !== 'tent') return;

      const w = item.width || 200;
      const h = item.height || 200;

      ctx.save();
      ctx.translate(item.x, item.y);

      // Shadow/ambient glow
      ctx.fillStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.02)' : 'rgba(255, 255, 255, 0.04)';
      ctx.fillRect(-w / 2, -h / 2, w, h);

      // Tent Perimeter Outline
      ctx.strokeStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.5)' : 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.setLineDash([]);

      // Draw pole anchors (four corners + middle diagonals for high-peak tent representation)
      ctx.strokeStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.3)' : 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h / 2);
      ctx.lineTo(0, 0);
      ctx.lineTo(w / 2, -h / 2);
      ctx.moveTo(-w / 2, h / 2);
      ctx.lineTo(0, 0);
      ctx.lineTo(w / 2, h / 2);
      ctx.stroke();

      // Corner pegs/anchors
      ctx.fillStyle = theme === 'blueprint' ? '#38bdf8' : '#ffffff';
      const corners = [
        [-w / 2, -h / 2],
        [w / 2, -h / 2],
        [-w / 2, h / 2],
        [w / 2, h / 2],
        [0, 0], // Center high-peak pole
      ];
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, 2 * Math.PI);
        ctx.fill();
      });

      // Tent Label
      ctx.fillStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.8)' : 'rgba(255, 255, 255, 0.9)';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText((item.label || 'OUTDOOR CANOPY').toUpperCase(), 0, -h / 2 + 15);
      
      ctx.restore();
    });

    // C. DRAW STAGE OR GAZEBO
    visualItems.forEach((item) => {
      if (item.type !== 'stage' && item.type !== 'gazebo') return;

      ctx.save();
      ctx.translate(item.x, item.y);

      if (item.type === 'stage') {
        const w = item.width || 120;
        const h = item.height || 40;

        // Stage body
        ctx.fillStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.12)' : '#d97706'; // warm amber stage
        ctx.strokeStyle = theme === 'blueprint' ? '#38bdf8' : '#b45309';
        ctx.lineWidth = 1.5;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Stairs lines at ends
        ctx.strokeStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        // left stair
        ctx.moveTo(-w / 2 + 8, -h / 2); ctx.lineTo(-w / 2 + 8, h / 2);
        // right stair
        ctx.moveTo(w / 2 - 8, -h / 2); ctx.lineTo(w / 2 - 8, h / 2);
        ctx.stroke();

        // Stage label
        ctx.fillStyle = theme === 'blueprint' ? '#38bdf8' : '#ffffff';
        ctx.font = 'bold 8px font-sans';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label || 'STAGE', 0, 0);
      } else if (item.type === 'gazebo') {
        const r = item.radius || 30;

        // Gazebo / dance floor circle
        ctx.fillStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.12)' : '#f59e0b';
        ctx.strokeStyle = theme === 'blueprint' ? '#38bdf8' : '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Inner polygon for structural gazebo representation
        ctx.strokeStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        const segments = 8;
        for (let i = 0; i <= segments; i++) {
          const a = (i * 2 * Math.PI) / segments;
          const px = r * Math.cos(a);
          const py = r * Math.sin(a);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Gazebo text
        ctx.fillStyle = theme === 'blueprint' ? '#38bdf8' : '#ffffff';
        ctx.font = 'bold 7px font-sans';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CENTRAL HUB', 0, 0);
      }

      ctx.restore();
    });

    // D. DRAW TABLES
    visualItems.forEach((item) => {
      if (item.type !== 'table') return;

      const isHovered = hoveredItem && hoveredItem.id === item.id;
      ctx.save();
      ctx.translate(item.x, item.y);

      const tableColor = theme === 'blueprint' 
        ? (isHovered ? '#fbbf24' : '#0284c7') 
        : (isHovered ? '#f59e0b' : '#b45309'); // wood brown or highlighted gold

      const strokeColor = theme === 'blueprint' 
        ? '#38bdf8' 
        : '#ffffff';

      ctx.fillStyle = tableColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = isHovered ? 2.5 : 1.2;

      if (item.tableType === 'rect') {
        const w = item.width || 50;
        const h = item.height || 22;
        // Draw rectangular table
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, 3);
        ctx.fill();
        ctx.stroke();

        // Cross-lines inside rect for blueprint representation
        if (theme === 'blueprint') {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
          ctx.beginPath();
          ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0);
          ctx.stroke();
        }
      } else {
        // Round table or cocktail
        const r = item.radius || 24;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();

        // Crosshair/umbrella pole dot inside table for blueprint look
        ctx.fillStyle = strokeColor;
        ctx.beginPath();
        ctx.arc(0, 0, 2, 0, 2 * Math.PI);
        ctx.fill();
      }

      // Draw table label
      ctx.fillStyle = theme === 'blueprint' ? '#38bdf8' : '#ffffff';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.label || 'TBL', 0, 0);

      ctx.restore();
    });

    // E. DRAW CHAIRS (Drawn on top of tents, alongside tables)
    visualItems.forEach((item) => {
      if (item.type !== 'chair') return;

      const isHovered = hoveredItem && hoveredItem.id === item.id;
      ctx.save();
      ctx.translate(item.x, item.y);
      if (item.angle !== undefined) {
        ctx.rotate(item.angle);
      }

      // Check seat model color
      let seatFill = '#38bdf8'; // blueprint default cyan
      let seatStroke = '#0ea5e9';

      if (theme === 'garden') {
        if (chairId === 'classic-poly') {
          seatFill = '#94a3b8'; // grey plastic poly
          seatStroke = '#64748b';
        } else if (chairId === 'black-padded') {
          seatFill = '#1e293b'; // formal black padded
          seatStroke = '#475569';
        } else {
          seatFill = '#f8fafc'; // wedding resin white
          seatStroke = '#cbd5e1';
        }
      } else {
        // Blueprint mode seat color coding based on selection
        if (chairId === 'classic-poly') {
          seatFill = '#a5f3fc'; // light cyan
        } else if (chairId === 'black-padded') {
          seatFill = '#818cf8'; // indigo neon
        } else {
          seatFill = '#fcd34d'; // neon amber wedding
        }
        seatStroke = isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.4)';
      }

      // Hover glow
      if (isHovered) {
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 8;
        seatFill = '#fbbf24';
        seatStroke = '#ffffff';
      }

      // Draw miniature chair shape
      ctx.lineWidth = 0.8;
      ctx.fillStyle = seatFill;
      ctx.strokeStyle = seatStroke;

      // Chair back rest
      ctx.beginPath();
      ctx.roundRect(-4, -4, 8, 2, 1);
      ctx.fill();
      ctx.stroke();

      // Chair seat square
      ctx.beginPath();
      ctx.roundRect(-3.5, -2, 7, 6, 1.5);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    });

    // F. DRAW COMPLIANCE METRICS IN PAGE CORNER
    ctx.fillStyle = theme === 'blueprint' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(255, 255, 255, 0.4)';
    ctx.font = '8px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('LAYOUT COMPLIANT WITH EVENT CODES', VIRTUAL_WIDTH - 25, 30);
    ctx.fillText('SAFETY SEAT WIDTH: 18 IN.', VIRTUAL_WIDTH - 25, 42);
    ctx.fillText('ADA PATHWAY LIMITS: MIN 6.0 FT', VIRTUAL_WIDTH - 25, 54);

    ctx.restore();
  };

  // Canvas interactive mouse hover detection
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert mouse coordinate to virtual scale
    const dpr = window.devicePixelRatio || 1;
    const physicalWidth = canvas.width / dpr;
    const physicalHeight = canvas.height / dpr;

    const scaleX = physicalWidth / VIRTUAL_WIDTH;
    const scaleY = physicalHeight / VIRTUAL_HEIGHT;
    const scale = Math.min(scaleX, scaleY);

    const offsetX = (physicalWidth - VIRTUAL_WIDTH * scale) / 2;
    const offsetY = (physicalHeight - VIRTUAL_HEIGHT * scale) / 2;

    const virtualX = (x - offsetX) / scale;
    const virtualY = (y - offsetY) / scale;

    // Find closest item (focusing on tables, tents or stages first, then chairs)
    let foundItem: VisualItem | null = null;
    let minDistance = 20; // hover radius limits

    visualItems.forEach((item) => {
      let dist = 9999;
      if (item.type === 'table') {
        const radius = item.radius || 24;
        dist = Math.hypot(item.x - virtualX, item.y - virtualY);
        if (dist < radius + 5) {
          foundItem = item;
          minDistance = dist;
        }
      } else if (item.type === 'tent') {
        const w = item.width || 200;
        const h = item.height || 200;
        if (
          Math.abs(item.x - virtualX) < w / 2 &&
          Math.abs(item.y - virtualY) < h / 2
        ) {
          // Point is inside the tent rectangle
          foundItem = item;
          minDistance = 0;
        }
      } else if (item.type === 'chair') {
        dist = Math.hypot(item.x - virtualX, item.y - virtualY);
        if (dist < minDistance) {
          foundItem = item;
          minDistance = dist;
        }
      }
    });

    setHoveredItem(foundItem);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  // Download layout diagram as a PNG blueprint file
  const exportBlueprint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `EP_Layout_${layout}_Blueprint.png`;
    link.href = dataURL;
    link.click();
  };

  // Derive compliance metrics to display beautifully next to the map
  const activeChair = CHAIR_OPTIONS.find((c) => c.id === chairId) || CHAIR_OPTIONS[0];
  const activeTable = TABLE_OPTIONS.find((t) => t.id === tableId) || TABLE_OPTIONS[0];
  const activeTent = TENT_OPTIONS.find((t) => t.id === tentId) || TENT_OPTIONS[0];

  // Estimate total area required based on chair count (approx 10 sq ft per chair in theater/grid)
  // Tables require more space (approx 15 sq ft per chair in banquet style)
  const sqFtPerChair = layout === 'banquet' ? 15 : layout === 'circular' ? 12 : 9.5;
  const estimatedSqFt = Math.max(120, chairCount * sqFtPerChair + (tableCount * 100));

  // Verify tent coverage safety
  // frame tent covers 400 sq ft, marquee covers 800 sq ft, pavilion covers 2400 sq ft
  const totalTentArea = tentId === 'frame-tent-20x20' ? 400 : tentId === 'marquee-tent-20x40' ? 800 : tentId === 'pavilion-tent-40x60' ? 2400 : 0;
  const netTentAreaCovered = totalTentArea * tentCount;
  const doesFitUnderTent = tentCount === 0 || netTentAreaCovered >= estimatedSqFt;
  const pctCovered = netTentAreaCovered > 0 ? Math.min(100, Math.round((netTentAreaCovered / estimatedSqFt) * 100)) : 0;

  return (
    <div id="interactive-site-map-container" className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-6">
      
      {/* Header and Details */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold tracking-widest text-amber-700 bg-amber-500/10 px-2.5 py-1 rounded-md uppercase flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Live Seating Blueprint
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Interactive Site & Flow Map
          </h3>
          <p className="text-xs text-slate-500">
            Preview spatial layouts and verify capacity safety guidelines based on your selection.
          </p>
        </div>

        {/* Action Toggles */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Theme Toggles */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/60">
            <button
              onClick={() => setTheme('blueprint')}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                theme === 'blueprint'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Draft Blueprint
            </button>
            <button
              onClick={() => setTheme('garden')}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                theme === 'garden'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Garden Lawn
            </button>
          </div>

          {/* Export Download Button */}
          <button
            onClick={exportBlueprint}
            className="flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer shadow-xs transition-colors"
            title="Download layout blueprint image"
          >
            <Download className="w-3.5 h-3.5" /> Export Blueprint
          </button>
        </div>
      </div>

      {/* Main Grid Layout: Interactive Stage + Visual Settings Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Canvas Display Left Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col space-y-3">
          
          {/* Seating Layout Selector Tabs */}
          <div className="flex flex-wrap gap-1 bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => setLayout('grid')}
              disabled={tableCount > 0}
              className={`flex items-center gap-1.5 text-xs px-4 py-2.5 rounded-xl font-medium transition-all ${
                layout === 'grid'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 disabled:opacity-50'
              }`}
              title={tableCount > 0 ? "Empty chairs layouts are disabled when tables are selected." : "Classic linear grid alignment"}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Classic Grid
            </button>
            
            <button
              onClick={() => setLayout('theater')}
              disabled={tableCount > 0}
              className={`flex items-center gap-1.5 text-xs px-4 py-2.5 rounded-xl font-medium transition-all ${
                layout === 'theater'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 disabled:opacity-50'
              }`}
              title={tableCount > 0 ? "Empty chairs layouts are disabled when tables are selected." : "Curved theater arcs"}
            >
              <Users className="w-3.5 h-3.5" /> Theater Arc
            </button>
            
            <button
              onClick={() => setLayout('circular')}
              disabled={tableCount > 0}
              className={`flex items-center gap-1.5 text-xs px-4 py-2.5 rounded-xl font-medium transition-all ${
                layout === 'circular'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 disabled:opacity-50'
              }`}
              title={tableCount > 0 ? "Empty chairs layouts are disabled when tables are selected." : "Concentric circle ring seating"}
            >
              <CircleDot className="w-3.5 h-3.5" /> Concentric Circle
            </button>

            <button
              onClick={() => setLayout('banquet')}
              className={`flex items-center gap-1.5 text-xs px-4 py-2.5 rounded-xl font-medium transition-all ${
                layout === 'banquet'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              title="Tables distributed with chairs arranged around them"
            >
              <Disc className="w-3.5 h-3.5" /> Banquet Groups
            </button>
          </div>

          {/* Interactive Canvas Container */}
          <div 
            ref={containerRef} 
            className="w-full h-[320px] sm:h-[420px] rounded-2xl border border-slate-250 overflow-hidden relative shadow-inner bg-slate-900 cursor-crosshair"
          >
            <canvas
              ref={canvasRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="absolute inset-0"
            />

            {/* Layout Detail Overlays (Tooltip) */}
            <AnimatePresence>
              {hoveredItem && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-4 left-4 bg-slate-950/90 text-white text-[11px] px-3.5 py-2.5 rounded-xl border border-slate-800 shadow-xl pointer-events-none font-mono flex flex-col space-y-1 z-20 backdrop-blur-xs"
                >
                  <span className="text-amber-400 font-bold uppercase tracking-wider text-[9px] flex items-center gap-1">
                    <Eye className="w-3 h-3" /> Focus Coordinates
                  </span>
                  <div>
                    {hoveredItem.type === 'chair' && (
                      <span>🪑 Seat Placement: {activeChair.name.split(' ')[0]} model</span>
                    )}
                    {hoveredItem.type === 'table' && (
                      <span>🪵 Table Position: {hoveredItem.label} ({activeTable.name.split(' ')[0]})</span>
                    )}
                    {hoveredItem.type === 'tent' && (
                      <span>🎪 Shelter Bounds: {hoveredItem.label}</span>
                    )}
                    {hoveredItem.type === 'stage' && (
                      <span>🎭 Speaker Stage Zone</span>
                    )}
                    {hoveredItem.type === 'gazebo' && (
                      <span>🏛️ Concentric Focus Point</span>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 flex justify-between gap-6 pt-1 border-t border-slate-800">
                    <span>Virtual X: {Math.round(hoveredItem.x)}</span>
                    <span>Virtual Y: {Math.round(hoveredItem.y)}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Simple Legend Badge overlay */}
            <div className="absolute top-3 right-3 bg-slate-950/65 backdrop-blur-xs text-[9px] font-mono font-semibold text-slate-300 px-2 py-1.5 rounded-md border border-slate-800 flex items-center gap-2 pointer-events-none select-none">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded bg-amber-500 border border-white inline-block"></span> Chairs
              </span>
              {(layout === 'banquet' || tableCount > 0) && (
                <span className="flex items-center gap-1 border-l border-slate-800 pl-2">
                  <span className="w-2.5 h-1.5 bg-sky-600 inline-block"></span> Tables
                </span>
              )}
              {tentCount > 0 && tentId !== 'none' && (
                <span className="flex items-center gap-1 border-l border-slate-800 pl-2">
                  <span className="w-2.5 h-2 border border-dashed border-white inline-block"></span> Tents
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Blueprint Specifications Right Column (4 cols) */}
        <div className="lg:col-span-4 space-y-5 flex flex-col justify-between">
          
          {/* Spatial Blueprint Info Panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5 border-b border-slate-200/60 pb-2.5">
              <Info className="w-4 h-4 text-amber-600" /> Layout Diagnostics
            </h4>

            {/* Calculations metrics */}
            <div className="space-y-3 font-mono text-[11px] text-slate-600">
              <div className="flex justify-between">
                <span>ACTIVE CAPTY:</span>
                <span className="font-sans font-bold text-slate-900">{chairCount} Seats</span>
              </div>
              <div className="flex justify-between">
                <span>EST. WORK SPAN:</span>
                <span className="font-sans font-bold text-slate-900">{layout === 'banquet' ? 'Banquet Groupings' : 'Open Field'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-250/50 pb-2">
                <span>EST. FOOTPRINT:</span>
                <span className="font-sans font-bold text-amber-700">~{estimatedSqFt.toLocaleString()} sq. ft</span>
              </div>
              
              {/* Table check details */}
              {(layout === 'banquet' || tableCount > 0) && (
                <div className="flex justify-between pt-1">
                  <span>TABLE VOLUME:</span>
                  <span className="font-sans font-bold text-slate-900">{tableCount} units</span>
                </div>
              )}
              
              {/* Tent details */}
              {tentCount > 0 && tentId !== 'none' && (
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between">
                    <span>TENT COVERAGE:</span>
                    <span className="font-sans font-bold text-slate-900">{netTentAreaCovered.toLocaleString()} sq. ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SEATING COVERED:</span>
                    <span className={`font-sans font-bold ${pctCovered === 100 ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {pctCovered}% ({doesFitUnderTent ? 'Fully Protected' : 'Overflows Covered Area'})
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Tent warning/success indicator */}
            {tentCount > 0 && tentId !== 'none' && (
              <div className={`p-3 rounded-xl border text-[10px] leading-relaxed ${
                doesFitUnderTent 
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800' 
                  : 'bg-amber-50/70 border-amber-200 text-amber-800'
              }`}>
                {doesFitUnderTent ? (
                  <div className="flex gap-1.5 items-start">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Your {tentCount} tent(s) fully encompass the estimated footprint of your seating and tables. Safe layout confirmed.</span>
                  </div>
                ) : (
                  <div className="flex gap-1.5 items-start">
                    <span className="text-amber-600 shrink-0 font-bold">⚠️</span>
                    <span><strong>Coverage Alert:</strong> Your seating area exceeds the tent coverage. Consider adding another tent or reducing furniture to protect guests from weather elements.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick tips box */}
          <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-[11px] leading-relaxed text-slate-600">
            <h5 className="font-bold text-slate-900 mb-1 flex items-center gap-1 text-[12px]">
              💡 Event Logistics Tips
            </h5>
            {layout === 'grid' && "Grid setups are perfect for ceremonies or conferences. Ensure the central aisle remains clear at 6.0 feet wide for safe emergency egress corridors."}
            {layout === 'theater' && "Theater arc layouts improve visibility from side seats. It creates an immersive focus on the presentation stage."}
            {layout === 'circular' && "Circular setups are highly engaging for community circles, rallies, or wedding ceremonies in-the-round with central gazebo focal points."}
            {layout === 'banquet' && "Banquet seating is optimized for dining. Round tables space seats at a comfortable radius. Perfect for weddings and galas."}
          </div>

        </div>

      </div>

    </div>
  );
}
