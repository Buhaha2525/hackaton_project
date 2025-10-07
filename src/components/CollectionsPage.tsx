import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, guidedTours } from '../data/mockData';
import { CategoryType, GuidedTour, TourType } from '../types';
import { ArrowLeft, Clock, MapPin, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface CollectionsPageProps {
  onBack: () => void;
  onCategoryClick: (categoryId: CategoryType) => void;
  onStartTour?: (tourId: TourType) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ 
  onBack, 
  onCategoryClick,
  onStartTour 
}) => {
  const { language } = useLanguage();
  const [selectedTour, setSelectedTour] = useState<GuidedTour | null>(null);

  const handleStartTour = (tourId: TourType) => {
    if (onStartTour) {
      onStartTour(tourId);
    } else {
      alert(`Démarrage du parcours "${guidedTours.find(t => t.id === tourId)?.name[language]}" (simulation)`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EED7C5] via-white to-[#EED7C5]">
      {/* Header */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#93441A] to-[#B67332] text-white">
        <div className="container mx-auto">
          <Button
            variant="outline"
            onClick={onBack}
            className="mb-6 bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          
          <h1 className="text-4xl md:text-5xl mb-4">
            Collections & Parcours
          </h1>
          <p className="text-xl opacity-90">
            Découvrez nos catégories d'œuvres et nos parcours guidés thématiques
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Tabs defaultValue="categories" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="categories">Catégories d'Œuvres</TabsTrigger>
              <TabsTrigger value="tours">Parcours Guidés</TabsTrigger>
            </TabsList>

            {/* Categories Tab */}
            <TabsContent value="categories">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-full border-[#B67332]/20"
                      onClick={() => onCategoryClick(category.id)}
                    >
                      <CardHeader className="bg-gradient-to-br from-[#EED7C5] to-[#B67332]/10">
                        <div className="text-5xl mb-4">{category.icon}</div>
                        <CardTitle className="text-2xl text-[#93441A]">{category.name[language]}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground">
                          {category.description[language]}
                        </p>
                        <Button 
                          className="w-full mt-4 bg-gradient-to-r from-[#93441A] to-[#B67332] hover:from-[#7a3715] hover:to-[#9e5f29] text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCategoryClick(category.id);
                          }}
                        >
                          Explorer cette collection
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Tours Tab */}
            <TabsContent value="tours">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {guidedTours.map((tour, index) => (
                  <motion.div
                    key={tour.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-full border-[#B67332]/20"
                      onClick={() => setSelectedTour(tour)}
                    >
                      <CardHeader className="bg-gradient-to-br from-[#EED7C5] to-[#B67332]/10">
                        <div className="text-5xl mb-4">{tour.icon}</div>
                        <CardTitle className="text-2xl text-[#93441A]">{tour.name[language]}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground mb-4">
                          {tour.description[language]}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-[#B67332]" />
                            <span>{tour.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-[#B67332]" />
                            <span>{tour.artworkIds.length} œuvres</span>
                          </div>
                        </div>
                        <Button 
                          className="w-full bg-gradient-to-r from-[#93441A] to-[#B67332] hover:from-[#7a3715] hover:to-[#9e5f29] text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStartTour(tour.id);
                          }}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Commencer le parcours
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Tour Details Modal */}
              {selectedTour && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
                  onClick={() => setSelectedTour(null)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white rounded-xl max-w-2xl w-full p-8"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="text-6xl">{selectedTour.icon}</div>
                      <div className="flex-1">
                        <h2 className="text-3xl mb-2 text-[#93441A]">{selectedTour.name[language]}</h2>
                        <p className="text-lg text-muted-foreground">{selectedTour.description[language]}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-4 bg-[#EED7C5] rounded-lg">
                        <div className="flex items-center gap-2 text-[#93441A] mb-1">
                          <Clock className="w-5 h-5" />
                          <span>Durée</span>
                        </div>
                        <p className="text-2xl text-[#93441A]">{selectedTour.duration}</p>
                      </div>
                      <div className="p-4 bg-[#EED7C5] rounded-lg">
                        <div className="flex items-center gap-2 text-[#93441A] mb-1">
                          <MapPin className="w-5 h-5" />
                          <span>Œuvres</span>
                        </div>
                        <p className="text-2xl text-[#93441A]">{selectedTour.artworkIds.length}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="mb-3 text-[#93441A]">Ce parcours inclut :</h3>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Audio guide en {language === 'fr' ? 'français' : language === 'en' ? 'anglais' : 'wolof'}</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Descriptions détaillées de chaque œuvre</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Contexte historique et culturel</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>Points de scan pour contenu exclusif</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        className="flex-1 bg-gradient-to-r from-[#93441A] to-[#B67332] hover:from-[#7a3715] hover:to-[#9e5f29] text-white"
                        onClick={() => handleStartTour(selectedTour.id)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Commencer maintenant
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setSelectedTour(null)}
                        className="border-[#B67332]/30"
                      >
                        Fermer
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};
