import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArtworkCard } from './ArtworkCard';
import {HeroSlider, Slide} from './HeroSlider';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, getFeaturedArtworks, exhibitions, events } from '../data/mockData';
import { Artwork, CategoryType } from '../types';
import { ArrowRight, Calendar, Image, Map as MapIcon, Route, Eye, Play } from 'lucide-react';

interface HomePageProps {
  onArtworkClick: (artwork: Artwork) => void;
  onCategoryClick: (categoryId: CategoryType) => void;
  onNavigate: (view: 'exhibitions' | 'events' | 'tours' | 'scan' | 'visit') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onArtworkClick, 
  onCategoryClick,
  onNavigate 
}) => {

  const slides: Slide[] = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1560448076-3f6f44b8acd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      title: 'Musée des Civilisations Noires',
      subtitle: 'Dakar, Sénégal',
      description: 'Découvrez la richesse et la diversité des civilisations noires à travers des expositions immersives et des collections uniques.',
      ctaText: 'Explorer les Collections',
      ctaLink: '/collections',
      duration: 6000
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1596383526467-59579c5e6c61?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Expositions Permanentes',
      subtitle: 'Patrimoine Culturel',
      description: 'Parcourez 10 000 ans d\'histoire africaine à travers nos galeries thématiques et nos installations interactives.',
      ctaText: 'Voir les Expositions',
      ctaLink: '/expositions',
      duration: 6000
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Art Africain Contemporain',
      subtitle: 'Création Moderne',
      description: 'Admirez les œuvres d\'artistes contemporains qui réinventent les traditions et expriment la modernité africaine.',
      ctaText: 'Découvrir l\'Art',
      ctaLink: '/art-contemporain',
      duration: 6000
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Visite Virtuelle 360°',
      subtitle: 'Expérience Immersive',
      description: 'Explorez le musée depuis chez vous avec notre visite virtuelle interactive et nos guides audio multilingues.',
      ctaText: 'Commencer la Visite',
      ctaLink: '/tours',
      duration: 6000
    }
  ];
  const { language, t } = useLanguage();

  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EED7C5] via-white to-[#EED7C5]">
      {/* Hero Slider */}
      <HeroSlider onExploreClick={scrollToCollections} />

      {/* Virtual Tour Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              {t('home.virtualTour')}
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              {t('visit.immersiveDesc')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapIcon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg mb-2">{t('tour.interactiveMap')}</h3>
                <p className="text-sm text-gray-600">
                  Explorez le plan interactif du musée avec localisation des œuvres
                </p>
              </Card>
              
              <Card className="p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Route className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg mb-2">{t('routes.title')}</h3>
                <p className="text-sm text-gray-600">
                  Choisissez parmi 4 parcours thématiques personnalisés
                </p>
              </Card>
              
              <Card className="p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-accent/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg mb-2">Navigation Immersive</h3>
                <p className="text-sm text-gray-600">
                  Découvrez les salles et œuvres en mode virtuel interactif
                </p>
              </Card>
            </div>
            
            <Button
              onClick={() => onNavigate('tours')}
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-3"
            >
              <Play className="w-5 h-5 mr-2" />
              {t('tour.startExploring')}
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Exhibitions */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl flex items-center gap-3">
              <Image className="w-8 h-8 text-[#93441A]" />
              {t('home.featuredExhibitions')}
            </h2>
            <Button 
              variant="outline"
              onClick={() => onNavigate('exhibitions')}
              className="gap-2"
            >
              {t('action.seeMore')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {exhibitions.slice(0, 2).map((exhibition) => (
              <Card 
                key={exhibition.id} 
                className="overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative h-64">
                  <img
                    src={exhibition.imageUrl}
                    alt={exhibition.title[language]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold mb-2">{exhibition.title[language]}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">{exhibition.description[language]}</p>
                  <div className="flex items-center text-sm text-[#B67332]">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(exhibition.startDate).toLocaleDateString(language)} - 
                    {new Date(exhibition.endDate).toLocaleDateString(language)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories with Featured Artworks */}
      <section id="collections" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">
              {t('home.discoverCollections')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explorez notre collection de plus de 18 000 œuvres d'art réparties en 6 catégories
            </p>
          </div>

          {categories.map((category) => {
            const categoryArtworks = getFeaturedArtworks(category.id);
            
            return (
              <div key={category.id} className="mb-16">
                <Card className="shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-[#EED7C5] to-[#B67332]/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{category.icon}</span>
                        <div>
                          <CardTitle className="text-2xl text-[#93441A]">{category.name[language]}</CardTitle>
                          <p className="text-muted-foreground mt-1">{category.description[language]}</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => onCategoryClick(category.id)}
                        className="bg-gradient-to-r from-[#93441A] to-[#B67332] hover:from-[#7a3715] hover:to-[#9e5f29] text-white"
                      >
                        {t('action.seeMore')}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardHeader>
                  
                  {categoryArtworks.length > 0 && (
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {categoryArtworks.map((artwork) => (
                          <ArtworkCard
                            key={artwork.id}
                            artwork={artwork}
                            onClick={() => onArtworkClick(artwork)}
                          />
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl flex items-center gap-3">
              <Calendar className="w-8 h-8 text-[#B67332]" />
              {t('home.upcomingEvents')}
            </h2>
            <Button 
              variant="outline"
              onClick={() => onNavigate('events')}
              className="gap-2"
            >
              {t('action.seeMore')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.slice(0, 2).map((event) => (
              <Card 
                key={event.id} 
                className="overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex gap-4 p-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#93441A] to-[#B67332] rounded-lg flex flex-col items-center justify-center text-white">
                      <span className="text-2xl">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="text-xs uppercase">
                        {new Date(event.date).toLocaleDateString(language, { month: 'short' })}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">{event.title[language]}</h3>
                    <p className="text-muted-foreground mb-3">{event.description[language]}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{event.time}</span>
                      <span>•</span>
                      <span>{event.category}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Features */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">
              Expériences Interactives
            </h2>
            <p className="text-lg text-muted-foreground">
              Découvrez le musée d'une nouvelle façon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => onNavigate('tours')}>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-[#93441A] to-[#B67332] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🗺️</span>
                </div>
                <h3 className="text-xl mb-3">Parcours Guidés</h3>
                <p className="text-muted-foreground mb-4">
                  Suivez des parcours thématiques personnalisés selon vos intérêts
                </p>
                <Button variant="outline" className="w-full border-[#B67332]/30">
                  Explorer les parcours
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => onNavigate('scan')}>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-[#B67332] to-[#93441A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📱</span>
                </div>
                <h3 className="text-xl mb-3">Points de Scan</h3>
                <p className="text-muted-foreground mb-4">
                  Scannez les QR codes et débloquez du contenu exclusif
                </p>
                <Button variant="outline" className="w-full border-[#B67332]/30">
                  Commencer à scanner
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer" onClick={() => onNavigate('visit')}>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-[#93441A] to-[#B67332] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🗺️</span>
                </div>
                <h3 className="text-xl mb-3">Plan du Musée</h3>
                <p className="text-muted-foreground mb-4">
                  Naviguez facilement avec notre carte interactive
                </p>
                <Button variant="outline" className="w-full border-[#B67332]/30">
                  Voir le plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-[#93441A] to-[#B67332] text-white shadow-2xl">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl mb-6">
                Planifiez votre visite
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                Découvrez les trésors du patrimoine africain dans un cadre exceptionnel
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg"
                  className="bg-white text-[#93441A] hover:bg-gray-100 px-8 py-6"
                  onClick={() => onNavigate('visit')}
                >
                  {t('action.bookTicket')}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 px-8 py-6 backdrop-blur-sm"
                  onClick={() => onNavigate('tours')}
                >
                  {t('home.virtualTour')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};
