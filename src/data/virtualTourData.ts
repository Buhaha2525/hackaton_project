// src/data/virtualTourData.ts
import { VirtualTourPoint } from '../components/VirtualTour/VirtualTour';

export const virtualTourData: VirtualTourPoint[] = [
    {
        id: 'hall-principal',
        title: 'Hall Principal',
        description: 'Entrée majestueuse du musée avec son architecture inspirée des cases rondes africaines',
        image: 'https://images.unsplash.com/photo-1560448076-3f6f44b8acd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1560448076-3f6f44b8acd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        coordinates: { x: 50, y: 50 },
        hotspots: [
            {
                id: 'hotspot-reception',
                title: 'Point Accueil',
                description: 'Espace d\'accueil et d\'information des visiteurs',
                coordinates: { x: 25, y: 60 }
            },
            {
                id: 'hotspot-escalier',
                title: 'Escalier Monumental',
                description: 'Accès aux étages supérieurs du musée',
                coordinates: { x: 75, y: 40 }
            }
        ]
    },
    {
        id: 'salle-civilisations-anciennes',
        title: 'Civilisations Anciennes',
        description: 'Découvrez les grandes civilisations noires de l\'antiquité',
        image: 'https://images.unsplash.com/photo-1596383526467-59579c5e6c61?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1596383526467-59579c5e6c61?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        coordinates: { x: 50, y: 50 },
        hotspots: [
            {
                id: 'hotspot-egypte',
                title: 'Égypte Antique',
                description: 'Artéfacts et documents de l\'Égypte des pharaons noirs',
                coordinates: { x: 30, y: 45 }
            }
        ]
    },
    {
        id: 'salle-art-contemporain',
        title: 'Art Contemporain Africain',
        description: 'Œuvres d\'artistes contemporains de la diaspora africaine',
        image: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        coordinates: { x: 50, y: 50 },
        hotspots: [
            {
                id: 'hotspot-peinture',
                title: 'Galerie Peinture',
                description: 'Tableaux et installations picturales modernes',
                coordinates: { x: 35, y: 60 }
            }
        ]
    }
];