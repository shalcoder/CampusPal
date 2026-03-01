import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Text, Sphere, Line } from '@react-three/drei';

function Node({ position, text, color, mastered }: { position: [number, number, number], text: string, color: string, mastered: boolean }) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Sphere args={[0.2, 32, 32]} position={position}>
                <meshStandardMaterial 
                    color={mastered ? color : '#3f3f46'} 
                    emissive={mastered ? color : '#18181b'} 
                    emissiveIntensity={mastered ? 2 : 0.5} 
                />
            </Sphere>
            <Text
                position={[position[0], position[1] - 0.4, position[2]]}
                fontSize={0.15}
                color="white"
                font="/fonts/Inter-Bold.woff" // Assuming font exists or fallback
                anchorX="center"
                anchorY="middle"
            >
                {text.toUpperCase()}
            </Text>
        </Float>
    );
}

function Connections({ nodes }: { nodes: any[] }) {
    const lines = useMemo(() => {
        const paths = [];
        for (let i = 0; i < nodes.length - 1; i++) {
            paths.push([nodes[i].pos, nodes[i + 1].pos]);
        }
        return paths;
    }, [nodes]);

    return (
        <group>
            {lines.map((points, i) => (
                <Line
                    key={i}
                    points={points}
                    color="#ef4444"
                    opacity={0.2}
                    transparent
                    lineWidth={1}
                />
            ))}
        </group>
    );
}

export function MasteryConstellation() {
    const nodes = [
        { id: 1, pos: [-2, 1, 0], text: 'Calculus', mastered: true, color: '#ef4444' },
        { id: 2, pos: [0, 2, -1], text: 'Linear Algebra', mastered: true, color: '#ef4444' },
        { id: 3, pos: [2, 1, 0], text: 'Probability', mastered: false, color: '#ef4444' },
        { id: 4, pos: [-1, -1, 1], text: 'Neural Nets', mastered: false, color: '#ef4444' },
        { id: 5, pos: [1, -1, -1], text: 'Optimization', mastered: false, color: '#ef4444' },
    ];

    return (
        <div className="h-[400px] w-full bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden relative shadow-sm shadow-black/50">
            <div className="absolute top-6 left-6 z-10 font-semibold text-xs text-zinc-500 uppercase tracking-wider">
                Skill Mastery Network
            </div>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Connections nodes={nodes} />
                {nodes.map(node => (
                    <Node key={node.id} position={node.pos as [number, number, number]} text={node.text} color={node.color} mastered={node.mastered} />
                ))}
            </Canvas>
            <div className="absolute bottom-6 right-6 z-10">
                 <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm">
                    Expand View
                 </button>
            </div>
        </div>
    );
}
