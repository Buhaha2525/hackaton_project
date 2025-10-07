import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { exhibitions } from '../data/mockData';

interface ExhibitionsPageProps {
  onBack: () => void;
}

export const ExhibitionsPage: React.FC<ExhibitionsPageProps> = ({ onBack }) => {
  const { t, language } = useLanguage();

  const isCurrentExhibition = (endDate: string) => {
    return new Date(endDate) >= new Date();
  };

  const currentExhibitions = exhibitions.filter(ex => isCurrentExhibition(ex.endDate));
  const upcomingExhibitions = exhibitions.filter(ex => !isCurrentExhibition(ex.startDate));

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
            {t('action.back')}
          </Button>
          
          <h1 className="text-4xl md:text-5xl mb-4">
            {t('exhibitions.title')}
          </h1>
          <p className="text-xl opacity-90">
            Découvrez nos expositions temporaires et permanentes
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto">
          {/* Current Exhibitions */}
          <div className="mb-16">
            <h2 className="text-3xl mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-[#93441A] to-[#B67332] rounded-full"></span>
              {t('exhibitions.current')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {currentExhibitions.map((exhibition) => (
                <Card key={exhibition.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative h-64">
                    <img
                      src={exhibition.imageUrl}
                      alt={exhibition.title[language]}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-green-500 text-white">
                      {t('exhibitions.current')}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl text-[#93441A]">{exhibition.title[language]}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      {exhibition.description[language]}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-[#B67332]" />
                      <span>
                        {new Date(exhibition.startDate).toLocaleDateString(language)} - {new Date(exhibition.endDate).toLocaleDateString(language)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-[#B67332]" />
                      <span>{exhibition.location[language]}</span>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#93441A] to-[#B67332] hover:from-[#7a3715] hover:to-[#9e5f29] text-white">
                      {t('action.seeMore')}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
