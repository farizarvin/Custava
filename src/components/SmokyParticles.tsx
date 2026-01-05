"use client";

// Pre-computed particle positions to avoid hydration mismatch
const PARTICLES = [
    { id: 0, size: 120, left: "15%", top: "20%", delay: 0, duration: 10 },
    { id: 1, size: 80, left: "75%", top: "35%", delay: 1.5, duration: 12 },
    { id: 2, size: 150, left: "45%", top: "60%", delay: 0.5, duration: 9 },
    { id: 3, size: 100, left: "85%", top: "15%", delay: 2, duration: 11 },
    { id: 4, size: 90, left: "25%", top: "80%", delay: 3, duration: 10 },
    { id: 5, size: 130, left: "60%", top: "45%", delay: 1, duration: 13 },
    { id: 6, size: 70, left: "10%", top: "55%", delay: 2.5, duration: 8 },
    { id: 7, size: 140, left: "90%", top: "70%", delay: 0.8, duration: 14 },
    { id: 8, size: 110, left: "35%", top: "10%", delay: 1.8, duration: 11 },
    { id: 9, size: 85, left: "55%", top: "85%", delay: 3.5, duration: 9 },
    { id: 10, size: 160, left: "5%", top: "40%", delay: 0.3, duration: 12 },
    { id: 11, size: 95, left: "70%", top: "25%", delay: 2.8, duration: 10 },
    { id: 12, size: 125, left: "40%", top: "95%", delay: 1.2, duration: 15 },
    { id: 13, size: 75, left: "80%", top: "50%", delay: 4, duration: 11 },
    { id: 14, size: 105, left: "20%", top: "30%", delay: 0.7, duration: 13 },
    { id: 15, size: 135, left: "50%", top: "75%", delay: 2.2, duration: 9 },
    { id: 16, size: 65, left: "95%", top: "5%", delay: 3.2, duration: 10 },
    { id: 17, size: 145, left: "30%", top: "65%", delay: 1.5, duration: 14 },
    { id: 18, size: 115, left: "65%", top: "90%", delay: 4.5, duration: 12 },
    { id: 19, size: 155, left: "12%", top: "8%", delay: 0.2, duration: 16 },
];

export default function SmokyParticles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {PARTICLES.map((particle) => (
                <div
                    key={particle.id}
                    className="smoky-particle"
                    style={{
                        width: particle.size,
                        height: particle.size,
                        left: particle.left,
                        top: particle.top,
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                    }}
                />
            ))}

            {/* Gradient overlays for smoky effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white opacity-50" />
        </div>
    );
}
