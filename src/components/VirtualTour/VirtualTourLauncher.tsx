// src/components/VirtualTour/VirtualTourLauncher.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Map, Clock, Users, X } from 'lucide-react';
import { VirtualTour, VirtualTourPoint } from './VirtualTour';

interface VirtualTourLauncherProps {
    tourPoints: VirtualTourPoint[];
}

export const VirtualTourLauncher: React.FC<VirtualTourLauncherProps> = ({
                                                                            tourPoints
                                                                        }) => {
    const [isTourActive, setIsTourActive] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    const featuredPoints = tourPoints.slice(0, 4);
    const totalDuration = tourPoints.length * 10; // Estimation 10min par point

    const startTour = () => {
        setIsTourActive(true);
        setShowPreview(false);
    };

    return (
        <>
            {/* Bouton de lancement */}
            <motion.button
                onClick={() => setShowPreview(true)}
                className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-full
                   font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300
                   hover:scale-105 flex items-center gap-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Play
                    size={24}
                    className="group-hover:scale-110 transition-transform"
                />
                Visite Virtuelle 360°
            </motion.button>

            {/* Modal de prévisualisation */}
            <AnimatePresence>
                {showPreview && !isTourActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setShowPreview(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* En-tête */}
                            <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white p-6">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h2 className="text-3xl font-bold mb-2">
                                            Visite Virtuelle 360°
                                        </h2>
                                        <p className="text-amber-100">
                                            Explorez le Musée des Civilisations Noires comme si vous y étiez
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setShowPreview(false)}
                                        className="text-white hover:text-amber-200 transition-colors p-2"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>
                            </div>

                            {/* Contenu */}
                            <div className="p-6">
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Points principaux */}
                                    <div>
                                        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                            <Map size={20} />
                                            Points de visite
                                        </h3>
                                        <div className="space-y-3">
                                            {featuredPoints.map((point) => (
                                                <div
                                                    key={point.id}
                                                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                                >
                                                    <img
                                                        src={point.thumbnail}
                                                        alt={point.title}
                                                        className="w-12 h-12 object-cover rounded"
                                                    />
                                                    <div>
                                                        <h4 className="font-medium text-sm">{point.title}</h4>
                                                        <p className="text-xs text-gray-600 line-clamp-1">
                                                            {point.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Informations pratiques */}
                                    <div className="space-y-4">
                                        <div className="bg-blue-50 p-4 rounded-lg">
                                            <h4 className="font-semibold text-lg mb-2">
                                                Ce que vous allez découvrir
                                            </h4>
                                            <ul className="space-y-2 text-sm text-gray-700">
                                                <li>• Vues panoramiques 360° haute définition</li>
                                                <li>• Guides audio explicatifs</li>
                                                <li>• Points d'intérêt interactifs</li>
                                                <li>• Navigation fluide entre les salles</li>
                                            </ul>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-amber-50 p-3 rounded-lg text-center">
                                                <Clock size={20} className="mx-auto mb-1 text-amber-600" />
                                                <div className="text-sm font-medium">{totalDuration} min</div>
                                                <div className="text-xs text-gray-600">Durée estimée</div>
                                            </div>
                                            <div className="bg-green-50 p-3 rounded-lg text-center">
                                                <Users size={20} className="mx-auto mb-1 text-green-600" />
                                                <div className="text-sm font-medium">{tourPoints.length}</div>
                                                <div className="text-xs text-gray-600">Points d'intérêt</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bouton de démarrage */}
                                <div className="mt-8 flex justify-center">
                                    <motion.button
                                        onClick={startTour}
                                        className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-12 py-4
                             rounded-full font-semibold text-lg hover:shadow-2xl transition-all
                             flex items-center gap-3 group"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Play
                                            size={24}
                                            className="group-hover:scale-110 transition-transform"
                                        />
                                        Commencer la visite
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tour virtuel actif */}
            <AnimatePresence>
                {isTourActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50"
                    >
                        <VirtualTour
                            points={tourPoints}
                            onClose={() => setIsTourActive(false)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};