import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { events } from '../data/mockData';

interface EventsPageProps {
  onBack: () => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onBack }) => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EED7C5] via-white to-[#EED7C5]">
      {/* Header */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#B67332] to-[#93441A] text-white">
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
            {t('events.title')}
          </h1>
          <p className="text-xl opacity-90">
            Participez à nos événements culturels et artistiques
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl mb-8 flex items-center gap-3">
            <span className="w-2 h-8 bg-gradient-to-b from-[#B67332] to-[#93441A] rounded-full"></span>
            {t('events.upcoming')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <img
                    src={event.imageUrl}
                    alt={event.title[language]}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-[#B67332] text-white">
                    {event.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-[#93441A]">{event.title[language]}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    {event.description[language]}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-[#B67332]" />
                    <span>{new Date(event.date).toLocaleDateString(language)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-[#B67332]" />
                    <span>{event.time}</span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-[#B67332] to-[#93441A] hover:from-[#9e5f29] hover:to-[#7a3715] text-white">
                    Réserver
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
