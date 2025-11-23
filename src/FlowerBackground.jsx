import React, { useEffect, useState } from 'react';
import './FlowerBackground.css';

const Flower = ({ style, color, parallaxOffset }) => {
    // Combine the base style (position) with the parallax transform
    // We need to preserve the scale from the style prop if it exists, but it's better handled separately
    // actually, the animation handles scale/translateY. Parallax should be an additional transform.
    // To avoid conflict with CSS animation transform, we can wrap the SVG or apply parallax to the wrapper
    // BUT CSS animation uses transform. 
    // Better approach: Wrapper has position and parallax transform. Inner div has CSS animation.

    return (
        <div
            className="flower-wrapper"
            style={{
                ...style,
                transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px) scale(${style.scale})`, // Apply parallax and base scale here
                transition: 'transform 0.1s ease-out'
            }}
        >
            <div
                className="flower flower-animate"
                style={{
                    animationDelay: style.animationDelay,
                    animationDuration: style.animationDuration,
                }}
            >
                <svg
                    width="50"
                    height="50"
                    viewBox="0 0 100 100"
                    fill={color}
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M50 50 C20 20 20 0 50 0 C80 0 80 20 50 50 Z" transform="rotate(0 50 50)" />
                    <path d="M50 50 C80 20 100 20 100 50 C100 80 80 80 50 50 Z" transform="rotate(0 50 50)" />
                    <path d="M50 50 C80 80 80 100 50 100 C20 100 20 80 50 50 Z" transform="rotate(0 50 50)" />
                    <path d="M50 50 C20 80 0 80 0 50 C0 20 20 20 50 50 Z" transform="rotate(0 50 50)" />
                    <circle cx="50" cy="50" r="10" fill="#FFD700" />
                </svg>
            </div>
        </div>
    );
};

const FlowerBackground = () => {
    const [flowers, setFlowers] = useState([]);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const flowerCount = 40; // Increased count
        const newFlowers = [];
        const colors = ['#6495ED', '#7B68EE', '#9370DB', '#8A2BE2', '#4169E1', '#ADD8E6'];

        for (let i = 0; i < flowerCount; i++) {
            const depth = 0.2 + Math.random() * 0.8; // 0.2 to 1.0
            newFlowers.push({
                id: i,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`, // shorter delay for entry
                animationDuration: `${4 + Math.random() * 4}s`,
                scale: 0.5 + depth * 0.8, // Closer flowers (higher depth) are bigger
                color: colors[Math.floor(Math.random() * colors.length)],
                depth: depth, // Used for parallax intensity
            });
        }
        setFlowers(newFlowers);

        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 50; // -25 to 25
            const y = (e.clientY / window.innerHeight - 0.5) * 50;
            setOffset({ x, y });
        };

        const handleDeviceOrientation = (e) => {
            // beta is front-to-back tilt in degrees, where front is positive
            // gamma is left-to-right tilt in degrees, where right is positive
            if (e.beta !== null && e.gamma !== null) {
                const x = (e.gamma / 45) * 50; // Clamp/scale as needed
                const y = (e.beta / 45) * 50;
                setOffset({ x, y });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('deviceorientation', handleDeviceOrientation);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('deviceorientation', handleDeviceOrientation);
        };
    }, []);

    return (
        <div className="flower-container">
            {flowers.map((flower) => (
                <Flower
                    key={flower.id}
                    color={flower.color}
                    style={{
                        left: flower.left,
                        top: flower.top,
                        scale: flower.scale,
                        animationDelay: flower.animationDelay,
                        animationDuration: flower.animationDuration,
                        position: 'absolute', // Ensure wrapper is absolute
                    }}
                    parallaxOffset={{
                        x: offset.x * flower.depth, // Apply depth factor
                        y: offset.y * flower.depth
                    }}
                />
            ))}
        </div>
    );
};

export default FlowerBackground;
