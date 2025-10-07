import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { AudioPlayer } from './AudioPlayer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';
import { Artwork } from '../types';
import { ArrowLeft, ArrowRight, ArrowLeft as PrevIcon, ArrowRight as NextIcon, Play, Info, Calendar, Palette, Ruler } from 'lucide-react';

interface ArtworkDetailProps {
  artwork: Artwork;
  onBack: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
}

export const ArtworkDetail: React.FC<ArtworkDetailProps> = ({
  artwork,
  onBack,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext
}) => {
  const { language, t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EED7C5] via-white to-[#EED7C5]">
      {/* Navigation Header */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={onBack}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('action.back')}
            </Button>
            
            <div className="flex items-center gap-2">
              {onPrevious && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onPrevious}
                  disabled={!hasPrevious}
                  className="gap-2"
                >
                  <PrevIcon className="w-4 h-4" />
                  {t('action.previous')}
                </Button>
              )}
              {onNext && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNext}
                  disabled={!hasNext}
                  className="gap-2"
                >
                  {t('action.next')}
                  <NextIcon className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-6">
            <Card className="overflow-hidden shadow-xl">
              <div className="relative">
                <ImageWithFallback
                  src={artwork.imageUrl}
                  alt={artwork.title[language]}
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {artwork.audioUrl && (
                    <Badge className="bg-[#B67332] text-white border-0">
                      Audio disponible
                    </Badge>
                  )}
                  {artwork.videoUrl && (
                    <Badge className="bg-[#93441A] text-white border-0">
                      Vidéo disponible
                    </Badge>
                  )}
                </div>
              </div>
            </Card>

            {/* Video Section */}
            {artwork.videoUrl && (
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Vidéo associée
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Vidéo multimédia (simulation)
                    </p>
                    <Button className="mt-4" onClick={() => alert('Vidéo serait affichée ici')}>
                      Lire la vidéo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            {/* Title and Basic Info */}
            <div>
              <h1 className="text-4xl md:text-5xl mb-4 leading-tight">
                {artwork.title[language]}
              </h1>
              
              {artwork.artist && (
                <p className="text-xl text-[#93441A] mb-2">
                  {artwork.artist[language]}
                </p>
              )}
              
              {artwork.period && (
                <p className="text-lg text-muted-foreground">
                  {artwork.period[language]}
                </p>
              )}
            </div>

            {/* Audio Player */}
            <AudioPlayer
              audioUrl={artwork.audioUrl}
              title={`Narration - ${artwork.title[language]}`}
            />

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  {artwork.description[language]}
                </p>
              </CardContent>
            </Card>

            {/* Technical Details */}
            <Card>
              <CardHeader>
                <CardTitle>Détails techniques</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {artwork.materials && (
                  <div className="flex items-start gap-3">
                    <Palette className="w-5 h-5 text-[#B67332] mt-0.5" />
                    <div>
                      <p>{t('details.materials')}</p>
                      <p className="text-muted-foreground">{artwork.materials[language]}</p>
                    </div>
                  </div>
                )}
                
                {artwork.dimensions && (
                  <div className="flex items-start gap-3">
                    <Ruler className="w-5 h-5 text-[#B67332] mt-0.5" />
                    <div>
                      <p>{t('details.dimensions')}</p>
                      <p className="text-muted-foreground">{artwork.dimensions[language]}</p>
                    </div>
                  </div>
                )}
                
                {artwork.period && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#B67332] mt-0.5" />
                    <div>
                      <p>{t('details.period')}</p>
                      <p className="text-muted-foreground">{artwork.period[language]}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Cultural Information */}
            <Card>
              <CardHeader>
                <CardTitle>{t('details.culturalInfo')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  {artwork.culturalInfo[language]}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};