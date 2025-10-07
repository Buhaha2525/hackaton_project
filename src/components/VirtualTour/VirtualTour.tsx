// src/components/VirtualTour/VirtualTour.tsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Compass,
    MapPin,
    Info,
    X,
    ChevronLeft,
    ChevronRight,
    Play,
    Pause
} from 'lucide-react';

export interface VirtualTourPoint {
    id: string;
    title: string;
    description: string;
    image: string;
    thumbnail: string;
    coordinates: { x: number; y: number };
    hotspots: Hotspot[];
    audioGuide?: string;
}

export interface Hotspot {
    id: string;
    title: string;
    description: string;
    coordinates: { x: number; y: number };
    targetPoint?: string;
}

interface VirtualTourProps {
    points: VirtualTourPoint[];
    initialPoint?: string;
    onClose?: () => void;
}

export const VirtualTour: React.FC<VirtualTourProps> = ({
                                                            points,
                                                            initialPoint,
                                                            onClose
                                                        }) => {
    const [currentPoint, setCurrentPoint] = useState<VirtualTourPoint>(
        points.find(p => p.id === initialPoint) || points[0]
    );
    const [isPlaying, setIsPlaying] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const [showInfo, setShowInfo] = useState(false);
    const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    // Gestion du plein écran
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    const toggleFullscreen = async () => {
        if (!containerRef.current) return;

        if (!document.fullscreenElement) {
            await containerRef.current.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    };

    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev + 0.25, 3));
    };

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev - 0.25, 0.5));
    };

    const handleReset = () => {
        setZoom(1);
        setRotation(0);
    };

    const handleRotate = () => {
        setRotation(prev => (prev + 90) % 360);
    };

    const goToPoint = (pointId: string) => {
        const point = points.find(p => p.id === pointId);
        if (point) {
            setCurrentPoint(point);
            setZoom(1);
            setRotation(0);
            setActiveHotspot(null);
            setShowInfo(false);
        }
    };

    const goToNextPoint = () => {
        const currentIndex = points.findIndex(p => p.id === currentPoint.id);
        const nextIndex = (currentIndex + 1) % points.length;
        goToPoint(points[nextIndex].id);
    };

    const goToPrevPoint = () => {
        const currentIndex = points.findIndex(p => p.id === currentPoint.id);
        const prevIndex = (currentIndex - 1 + points.length) % points.length;
        goToPoint(points[prevIndex].id);
    };

    const toggleAudioGuide = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else if (currentPoint.audioGuide) {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full bg-black overflow-hidden"
        >
            {/* Image principale avec zoom et rotation */}
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.img
                    ref={imageRef}
                    src={currentPoint.image}
                    alt={currentPoint.title}
                    className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing"
                    style={{
                        scale: zoom,
                        rotate: `${rotation}deg`,
                    }}
                    drag
                    dragConstraints={{
                        top: -100,
                        left: -100,
                        right: 100,
                        bottom: 100,
                    }}
                    whileTap={{ cursor: 'grabbing' }}
                />

                {/* Hotspots */}
                {currentPoint.hotspots.map((hotspot) => (
                    <motion.button
                        key={hotspot.id}
                        className={`absolute w-8 h-8 rounded-full bg-blue-600 border-2 border-white 
                       flex items-center justify-center text-white font-bold text-sm
                       hover:scale-110 transition-transform z-20
                       ${activeHotspot?.id === hotspot.id ? 'bg-blue-800 scale-110' : ''}`}
                        style={{
                            left: `${hotspot.coordinates.x}%`,
                            top: `${hotspot.coordinates.y}%`,
                            transform: 'translate(-50%, -50%)',
                        }}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setActiveHotspot(hotspot)}
                        onMouseEnter={() => setActiveHotspot(hotspot)}
                        onMouseLeave={() => setActiveHotspot(null)}
                    >
                        <MapPin size={16} />
                    </motion.button>
                ))}
            </div>

            {/* Audio Guide */}
            {currentPoint.audioGuide && (
                <audio
                    ref={audioRef}
                    src={currentPoint.audioGuide}
                    onEnded={() => setIsPlaying(false)}
                />
            )}

            {/* Overlay d'information */}
            <AnimatePresence>
                {showInfo && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute bottom-4 left-4 right-4 bg-black/80 text-white p-4 rounded-lg backdrop-blur-sm z-30"
                    >
                        <h3 className="text-xl font-bold mb-2">{currentPoint.title}</h3>
                        <p className="text-gray-200">{currentPoint.description}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Info hotspot */}
            <AnimatePresence>
                {activeHotspot && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-4 left-4 bg-white/95 text-black p-4 rounded-lg shadow-2xl z-40 max-w-sm"
                        style={{
                            left: `${activeHotspot.coordinates.x}%`,
                            top: `${activeHotspot.coordinates.y}%`,
                            transform: 'translateY(-100%)',
                        }}
                    >
                        <h4 className="font-bold text-lg mb-2">{activeHotspot.title}</h4>
                        <p className="text-sm text-gray-700 mb-3">{activeHotspot.description}</p>
                        {activeHotspot.targetPoint && (
                            <button
                                onClick={() => goToPoint(activeHotspot.targetPoint!)}
                                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                            >
                                Visiter
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Contrôles principaux */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute top-4 right-4 flex flex-col gap-2 z-30"
                    >
                        {/* Bouton fermer */}
                        <button
                            onClick={onClose}
                            className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors shadow-lg"
                        >
                            <X size={20} />
                        </button>

                        {/* Contrôles de navigation */}
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={handleZoomIn}
                                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                                    title="Zoomer"
                                >
                                    <ZoomIn size={20} />
                                </button>
                                <button
                                    onClick={handleZoomOut}
                                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                                    title="Dézoomer"
                                >
                                    <ZoomOut size={20} />
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                                    title="Réinitialiser"
                                >
                                    <RotateCcw size={20} />
                                </button>
                                <button
                                    onClick={handleRotate}
                                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                                    title="Tourner"
                                >
                                    <Compass size={20} />
                                </button>
                                <button
                                    onClick={() => setShowInfo(!showInfo)}
                                    className={`p-2 hover:bg-gray-200 rounded transition-colors ${
                                        showInfo ? 'bg-blue-100 text-blue-600' : ''
                                    }`}
                                    title="Informations"
                                >
                                    <Info size={20} />
                                </button>
                                {currentPoint.audioGuide && (
                                    <button
                                        onClick={toggleAudioGuide}
                                        className={`p-2 hover:bg-gray-200 rounded transition-colors ${
                                            isPlaying ? 'bg-green-100 text-green-600' : ''
                                        }`}
                                        title="Guide audio"
                                    >
                                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                                    </button>
                                )}
                                <button
                                    onClick={toggleFullscreen}
                                    className="p-2 hover:bg-gray-200 rounded transition-colors"
                                    title="Plein écran"
                                >
                                    <div className="w-5 h-5 border-2 border-current rounded" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Navigation entre points */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4 z-30">
                <button
                    onClick={goToPrevPoint}
                    className="bg-white/90 p-3 rounded-full hover:bg-white shadow-lg transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>

                {/* Points de navigation */}
                <div className="flex gap-2 items-center bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    {points.map((point, index) => (
                        <button
                            key={point.id}
                            onClick={() => goToPoint(point.id)}
                            className={`w-3 h-3 rounded-full transition-all ${
                                currentPoint.id === point.id
                                    ? 'bg-blue-600 scale-125'
                                    : 'bg-gray-400 hover:bg-gray-600'
                            }`}
                            title={point.title}
                        />
                    ))}
                </div>

                <button
                    onClick={goToNextPoint}
                    className="bg-white/90 p-3 rounded-full hover:bg-white shadow-lg transition-colors"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Carte des points */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg z-30 max-w-xs">
                <h3 className="font-bold text-lg mb-2">Points de visite</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                    {points.map((point) => (
                        <button
                            key={point.id}
                            onClick={() => goToPoint(point.id)}
                            className={`w-full text-left p-2 rounded transition-colors ${
                                currentPoint.id === point.id
                                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                    : 'hover:bg-gray-100'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src={point.thumbnail}
                                    alt={point.title}
                                    className="w-10 h-10 object-cover rounded"
                                />
                                <span className="font-medium text-sm">{point.title}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Indicateur de chargement */}
            <AnimatePresence>
                {!currentPoint.image && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/50 z-40"
                    >
                        <div className="text-white text-lg">Chargement...</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};