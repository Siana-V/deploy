import React, { useRef, useEffect } from 'react';
import { useReducedMotion, useInView } from 'framer-motion';

const AnimatedDataBackground = () => {
    const canvasRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { margin: "200px" });

    useEffect(() => {
        if (!canvasRef.current) return;
        
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { alpha: true });
        let animationFrameId;
        
        // Randomly initialized dots that computationally persist across frame life cycles for visual consistency
        const dots = Array.from({ length: 24 }).map(() => ({
            x: Math.random(), 
            y: Math.random(),
            size: Math.random() * 3 + 3,
            color: ['rgba(24,95,165,0.40)', 'rgba(15,118,110,0.30)', 'rgba(55,138,221,0.28)'][Math.floor(Math.random() * 3)],
            driftX: (Math.random() * 24 - 12),
            driftY: (Math.random() * 24 - 12),
            duration: Math.random() * 5000 + 4000,
            delay: Math.random() * 3000
        }));

        let startTime = performance.now();

        const render = (currentTime) => {
            // Target specific frame offsets and lock them cleanly if hardware reduced motion is flipped
            const time = prefersReducedMotion ? 5000 : (currentTime - startTime);
            
            const width = canvas.offsetWidth;
            const height = canvas.offsetHeight;
            
            if (canvas.width !== width || canvas.height !== height) {
                // Auto upscale pixel ratios to ensure crisp SVG-like vector tracing
                const dpr = window.devicePixelRatio || 1;
                canvas.width = width * dpr;
                canvas.height = height * dpr;
                ctx.scale(dpr, dpr);
            }

            // Wipe dirty bounding blocks
            ctx.clearRect(0, 0, width, height);

            // LAYER 1: GRID Underlay (Static Data Map)
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(24,95,165,0.04)';
            ctx.lineWidth = 1;
            for(let x=0; x<=width; x+=48) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
            for(let y=0; y<=height; y+=48) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
            ctx.stroke();

            // LAYER 2: LINE GRAPH (Bezier Waveform Interpolation)
            const drawLine = (amplitude, phaseOffset, speed, color, lineWidth, isDashed) => {
                ctx.beginPath();
                ctx.strokeStyle = color;
                ctx.lineWidth = lineWidth;
                ctx.setLineDash(isDashed ? [6, 4] : []);
                
                const centerY = height * 0.55;
                for(let x = 0; x <= width + 60; x += 60) {
                    const waveTime = (time / 1000) * speed;
                    const waveX = x / 250;
                    const y = centerY + amplitude * Math.sin(waveX + waveTime + phaseOffset);
                    
                    if (x === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        const prevWaveX = (x - 60) / 250;
                        const prevY = centerY + amplitude * Math.sin(prevWaveX + waveTime + phaseOffset);
                        ctx.bezierCurveTo(x - 30, prevY, x - 30, y, x, y);
                    }
                }
                ctx.stroke();
            }

            drawLine(30, 0, 0.3, 'rgba(24,95,165,0.10)', 1.5, false);
            drawLine(20, 2.1, 0.2, 'rgba(15,118,110,0.07)', 1, false);
            drawLine(40, 4.2, 0.15, 'rgba(24,95,165,0.05)', 1, true);
            ctx.setLineDash([]); // Wipe contextual flags

            // LAYER 3: SCATTER DOTS (Organic Point Mapping)
            dots.forEach(dot => {
                const t = Math.max(0, time - dot.delay);
                const progress = prefersReducedMotion ? 0 : (t / dot.duration);
                const currentX = (dot.x * width) + dot.driftX * Math.sin(progress * Math.PI * 2);
                const currentY = (dot.y * height) + dot.driftY * Math.cos(progress * Math.PI * 2);

                ctx.beginPath();
                ctx.fillStyle = dot.color;
                ctx.arc(currentX, currentY, dot.size, 0, Math.PI * 2);
                ctx.fill();
            });

            // LAYER 4: DONUT CHART (Rotational Ring Slice)
            const donutX = width - 140 + 80;
            const donutY = height / 2;
            const donutRadius = 126;
            
            const donutRotation = prefersReducedMotion ? 0 : (time / 30000) * Math.PI * 2;
            
            ctx.save();
            ctx.translate(donutX, donutY);
            ctx.rotate(donutRotation);
            
            const gapRad = 3 / donutRadius; // Translate the 3px padding dynamically 
            
            const drawSegment = (startPct, endPct, color) => {
                ctx.beginPath();
                ctx.strokeStyle = color;
                ctx.lineWidth = 28;
                const startAngle = startPct * Math.PI * 2 + gapRad;
                const endAngle = endPct * Math.PI * 2 - gapRad;
                if (endAngle > startAngle) {
                    ctx.arc(0, 0, donutRadius, startAngle, endAngle);
                    ctx.stroke();
                }
            }
            
            drawSegment(0, 0.45, 'rgba(24,95,165,0.42)');
            drawSegment(0.45, 0.75, 'rgba(15,118,110,0.32)');
            drawSegment(0.75, 1.0, 'rgba(55,138,221,0.28)');
            
            ctx.restore(); // Destroy matrix offset

            // LAYER 5: SMALL DONUT (Top-left corner, partially off-canvas like the right one)
            // Anchor the centre outside the canvas so only ~3/4 of the ring is visible
            const smallDonutRadius = 96;
            // Place centre at ~0.92×radius so the canvas corner naturally clips ~1/4 of the ring
            const smallDonutX = smallDonutRadius * 0.92;
            const smallDonutY = smallDonutRadius * 0.92;
            const smallDonutRotation = prefersReducedMotion ? 0 : -(time / 22000) * Math.PI * 2;

            ctx.save();
            ctx.translate(smallDonutX, smallDonutY);
            ctx.rotate(smallDonutRotation);

            const smallGapRad = 3 / smallDonutRadius;

            const drawSmallSegment = (startPct, endPct, color) => {
                ctx.beginPath();
                ctx.strokeStyle = color;
                ctx.lineWidth = 28; // same visual weight as main donut
                const startAngle = startPct * Math.PI * 2 + smallGapRad;
                const endAngle = endPct * Math.PI * 2 - smallGapRad;
                if (endAngle > startAngle) {
                    ctx.arc(0, 0, smallDonutRadius, startAngle, endAngle);
                    ctx.stroke();
                }
            };

            drawSmallSegment(0, 0.45, 'rgba(55,138,221,0.38)');
            drawSmallSegment(0.45, 0.75, 'rgba(15,118,110,0.30)');
            drawSmallSegment(0.75, 1.0,  'rgba(24,95,165,0.36)');

            ctx.restore();

            // Optimization hooks - only schedule new frame allocations if active natively inside the browser tree
            if (!prefersReducedMotion && isInView) {
                animationFrameId = requestAnimationFrame(render);
            }
        };

        if (prefersReducedMotion || !isInView) {
            render(startTime);
        } else {
            animationFrameId = requestAnimationFrame(render);
        }

        return () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, [prefersReducedMotion, isInView]);

    return (
        <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-multiply">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        </div>
    );
}

export default AnimatedDataBackground;
