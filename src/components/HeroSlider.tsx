// src/components/HeroSlider.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  MapPin,
  Clock,
  Users
} from 'lucide-react';
import { VirtualTourLauncher } from './VirtualTour/VirtualTourLauncher';
import { virtualTourData } from '../data/virtualTourData'; // Chemin corrigé

export interface Slide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  overlay?: boolean;
  duration?: number;
  audio?: string;
}

interface HeroSliderProps {
  slides: Slide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
  onNavigate?: (view: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
                                                        slides = [],
                                                        autoPlay = true,
                                                        autoPlayInterval = 5000,
                                                        showControls = true,
                                                        showIndicators = true,
                                                        onNavigate
                                                      }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleCtaClick = (e: React.MouseEvent, ctaLink: string) => {
    e.preventDefault();
    if (onNavigate) {
      const view = ctaLink.replace('/', '') as any;
      onNavigate(view);
    }
  };

  useEffect(() => {
    if (!isPlaying || slides.length === 0) return;

    const totalDuration = slides[currentSlide]?.duration || autoPlayInterval;
    const step = 100 / (totalDuration / 100);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + step;
      });
    }, 100);

    const slideTimeout = setTimeout(() => {
      if (progress >= 100) {
        nextSlide();
      }
    }, totalDuration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(slideTimeout);
    };
  }, [isPlaying, currentSlide, progress, autoPlayInterval, slides, nextSlide]);

  useEffect(() => {
    const preloadImages = async () => {
      const imagePromises = slides.map((slide) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = slide.image;
          img.onload = resolve;
          img.onerror = reject;
        });
      });

      try {
        await Promise.all(imagePromises);
        setIsLoading(false);
      } catch (error) {
        console.error('Error preloading images:', error);
        setIsLoading(false);
      }
    };

    if (slides.length > 0) {
      preloadImages();
    }
  }, [slides]);

  if (slides.length === 0) {
    return (
        <div className="w-full h-screen bg-gradient-to-br from-amber-900 to-black flex items-center justify-center">
          <div className="text-white text-center p-8">
            <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold mb-2">Chargement des slides...</h2>
            <p>Préparation de votre visite immersive</p>
          </div>
        </div>
    );
  }

  const currentSlideData = slides[currentSlide];

  return (
      <div className="relative w-full h-screen overflow-hidden bg-black">
        <div
            className="relative w-full h-full"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.div
                key={currentSlideData.id}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <img
                  src={currentSlideData.image}
                  alt={currentSlideData.title}
                  className={`w-full h-full object-cover transition-all duration-1000 ${
                      isLoading ? 'blur-sm scale-105' : 'blur-0 scale-100'
                  }`}
                  onLoad={() => setIsLoading(false)}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-white"
                    >
                      <motion.p
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5, duration: 0.6 }}
                          className="text-amber-400 font-semibold text-lg mb-4 flex items-center gap-2"
                      >
                        <MapPin size={20} />
                        {currentSlideData.subtitle}
                      </motion.p>

                      <motion.h1
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7, duration: 0.8 }}
                          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
                      >
                        {currentSlideData.title}
                      </motion.h1>

                      <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.9, duration: 0.8 }}
                          className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl"
                      >
                        {currentSlideData.description}
                      </motion.p>

                      <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1, duration: 0.8 }}
                          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                      >
                        <button
                            onClick={(e) => handleCtaClick(e, currentSlideData.ctaLink)}
                            className="bg-amber-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-amber-700 transition-all duration-300 shadow-2xl hover:shadow-3xl inline-flex items-center gap-2 group"
                        >
                          {currentSlideData.ctaText}
                          <ChevronRight
                              size={20}
                              className="group-hover:translate-x-1 transition-transform"
                          />
                        </button>

                        <div className="mt-4 sm:mt-0">
                          <VirtualTourLauncher tourPoints={virtualTourData} />
                        </div>
                      </motion.div>

                      <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.3, duration: 0.8 }}
                          className="flex flex-wrap gap-4 sm:gap-6 mt-6 sm:mt-8 text-gray-300 text-sm sm:text-base"
                      >
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="sm:w-5 sm:h-5" />
                          <span>Ouvert de 9h à 18h</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={16} className="sm:w-5 sm:h-5" />
                          <span>Accessible à tous</span>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="text-white text-center">
                  <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p>Chargement de l'expérience...</p>
                </div>
              </div>
          )}
        </div>

        {showControls && (
            <>
              <button
                  onClick={prevSlide}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10 group"
                  aria-label="Slide précédent"
              >
                <ChevronLeft
                    size={20}
                    className="sm:w-6 sm:h-6 group-hover:-translate-x-1 transition-transform"
                />
              </button>

              <button
                  onClick={nextSlide}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300 z-10 group"
                  aria-label="Slide suivant"
              >
                <ChevronRight
                    size={20}
                    className="sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform"
                />
              </button>

              <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2 sm:gap-4 bg-black/30 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 z-10">
                <button
                    onClick={togglePlay}
                    className="text-white hover:text-amber-400 transition-colors p-1 sm:p-2"
                    aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={16} className="sm:w-5 sm:h-5" /> : <Play size={16} className="sm:w-5 sm-h-5" />}
                </button>

                <div className="w-20 sm:w-32 h-1 bg-white/30 rounded-full overflow-hidden">
                  <div
                      className="h-full bg-amber-500 transition-all duration-100"
                      style={{ width: `${progress}%` }}
                  />
                </div>

                {showIndicators && (
                    <div className="flex items-center gap-1 sm:gap-2">
                      {slides.map((_, index) => (
                          <button
                              key={index}
                              onClick={() => goToSlide(index)}
                              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                                  index === currentSlide
                                      ? 'bg-amber-500 scale-125'
                                      : 'bg-white/50 hover:bg-white/70'
                              }`}
                              aria-label={`Aller au slide ${index + 1}`}
                          />
                      ))}
                    </div>
                )}

                <div className="text-white text-xs sm:text-sm font-medium min-w-8 sm:min-w-16 text-center">
                  {currentSlide + 1} / {slides.length}
                </div>
              </div>
            </>
        )}
      </div>
  );
};

export default HeroSlider;