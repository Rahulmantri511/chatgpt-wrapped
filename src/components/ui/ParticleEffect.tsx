'use client';

import { useEffect, useState } from 'react';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    delay: number;
    duration: number;
}

const COLORS = [
    'rgba(139, 92, 246, 0.6)',  // Purple
    'rgba(236, 72, 153, 0.6)',  // Pink
    'rgba(59, 130, 246, 0.6)',  // Blue
    'rgba(16, 185, 129, 0.6)',  // Green
    'rgba(245, 158, 11, 0.6)',  // Orange
];

export default function ParticleEffect({ count = 20 }: { count?: number }) {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const generated: Particle[] = [];
        for (let i = 0; i < count; i++) {
            generated.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 8 + 4,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                delay: Math.random() * 5,
                duration: Math.random() * 10 + 10,
            });
        }
        setParticles(generated);
    }, [count]);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="particle"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        backgroundColor: particle.color,
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}
