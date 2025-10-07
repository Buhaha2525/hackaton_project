import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface HistoryPageProps {
  onBack: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onBack }) => {
  const { language } = useLanguage();

  const museumHistory = {
    fr: {
      title: "L'Histoire du Musée",
      intro: "Le Musée des Civilisations Noires (MCN) est un joyau culturel inauguré en décembre 2018 à Dakar, Sénégal.",
      sections: [
        {
          title: "Vision et Mission",
          content: "Conçu comme un lieu de mémoire et de célébration, le MCN préserve et valorise le patrimoine africain et de la diaspora. Il incarne la vision panafricaine du président Léopold Sédar Senghor qui rêvait d'un espace dédié aux civilisations noires."
        },
        {
          title: "Architecture",
          content: "Le bâtiment, d'une surface de 14 000 m², est une œuvre architecturale moderne qui allie design contemporain et symboles traditionnels africains. Sa structure circulaire évoque l'unité et la continuité culturelle."
        },
        {
          title: "Collections",
          content: "Le musée abrite plus de 18 000 œuvres réparties en 6 catégories principales : Sculpture, Peinture, Photographie, Tapisserie, Vidéo Art et Installation. Ces collections retracent l'histoire, l'art et les traditions des peuples africains."
        },
        {
          title: "Rayonnement International",
          content: "Le MCN est devenu un centre culturel de référence en Afrique, accueillant des expositions internationales, des conférences et des événements artistiques qui attirent des visiteurs du monde entier."
        }
      ]
    },
    en: {
      title: "Museum History",
      intro: "The Museum of Black Civilizations (MCN) is a cultural jewel inaugurated in December 2018 in Dakar, Senegal.",
      sections: [
        {
          title: "Vision and Mission",
          content: "Conceived as a place of memory and celebration, the MCN preserves and promotes African and diaspora heritage. It embodies the Pan-African vision of President Léopold Sédar Senghor who dreamed of a space dedicated to Black civilizations."
        },
        {
          title: "Architecture",
          content: "The building, covering 14,000 m², is a modern architectural work that combines contemporary design with traditional African symbols. Its circular structure evokes cultural unity and continuity."
        },
        {
          title: "Collections",
          content: "The museum houses more than 18,000 works divided into 6 main categories: Sculpture, Painting, Photography, Tapestry, Video Art and Installation. These collections trace the history, art and traditions of African peoples."
        },
        {
          title: "International Recognition",
          content: "The MCN has become a leading cultural center in Africa, hosting international exhibitions, conferences and artistic events that attract visitors from around the world."
        }
      ]
    },
    wo: {
      title: "Tàriix bu Musée bi",
      intro: "Musée des Civilisations Noires (MCN) ab jëfandikukaay bu mag la, ubbi nañ ko ci Disàmbar 2018 ci Ndakaaru, Senegaal.",
      sections: [
        {
          title: "Xelam ak Jumtukaay",
          content: "MCN dafay gëstu tàriix ak dibéer bu Afrig ak diaspora bi. Dafa yëkk xelam panafricain bu President Léopold Sédar Senghor, kuy dóor ab bëri jëfandikukaay ngir civilisations yu ñuul."
        },
        {
          title: "Architecture",
          content: "Bâtiment bi am na 14,000 m², dafay ab œuvre architecturale yu bees, tëral na design yu réew ak symboles yu gàddi yu Afrig. Xeetu circulaire bi dafay jamonoy unité ak continuité culturelle."
        },
        {
          title: "Collections yi",
          content: "Musée bi am na 18,000 œuvres yu réy ci 6 catégories: Jaarul, Nat, Nataal, Tapisserie, Vidéo Art ak Installation. Collections yi dañuy soolo tàriix, jaay ak gàddi yu Afrig."
        },
        {
          title: "Rayonnement International",
          content: "MCN dafa jàpp ab bëri jëfandikukaay bu mag ci Afrig, tëral na expositions, conférences ak événements artistiques yu international, jël nañ ay njool ci àdduna bi."
        }
      ]
    }
  };

  const currentHistory = museumHistory[language];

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
          
          <div className="flex items-center gap-4 mb-4">
            <BookOpen className="w-12 h-12" />
            <h1 className="text-4xl md:text-5xl">
              {currentHistory.title}
            </h1>
          </div>
          <p className="text-xl opacity-90">
            Découvrez l'histoire et la mission du Musée des Civilisations Noires
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Card className="shadow-lg border-[#B67332]/20 mb-8">
              <CardContent className="p-8">
                <p className="text-xl mb-8 text-muted-foreground italic leading-relaxed">
                  {currentHistory.intro}
                </p>

                <div className="space-y-8">
                  {currentHistory.sections.map((section, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 }}
                      className="border-l-4 border-[#B67332] pl-6 py-2"
                    >
                      <h3 className="text-2xl mb-3 text-[#93441A]">
                        {section.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {section.content}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-[#B67332]/20">
              <CardHeader className="bg-gradient-to-r from-[#EED7C5] to-[#B67332]/10">
                <CardTitle className="text-2xl text-[#93441A]">Chiffres Clés</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-6 bg-gradient-to-br from-[#EED7C5] to-white rounded-xl">
                    <div className="text-4xl text-[#93441A] mb-2">2018</div>
                    <div className="text-sm text-muted-foreground">Année d'ouverture</div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-[#EED7C5] to-white rounded-xl">
                    <div className="text-4xl text-[#93441A] mb-2">14 000 m²</div>
                    <div className="text-sm text-muted-foreground">Surface totale</div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-[#EED7C5] to-white rounded-xl">
                    <div className="text-4xl text-[#93441A] mb-2">18 000+</div>
                    <div className="text-sm text-muted-foreground">Œuvres</div>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-[#EED7C5] to-white rounded-xl">
                    <div className="text-4xl text-[#93441A] mb-2">6</div>
                    <div className="text-sm text-muted-foreground">Catégories</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
