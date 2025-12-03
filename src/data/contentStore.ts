import { ContentItem } from '../models/schemas';

// In-memory data store with authentic Chiquito de la Calzada content
export const contentStore: ContentItem[] = [
  // Jokes (chistes)
  {
    id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
    type: 'joke',
    text: 'Una vez fui al médico y me dijo: "Chiquito, tienes que dejar de beber". Y le dije: "Doctor, si no bebo, ¿cómo voy a tragar?"'
  },
  {
    id: 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e',
    type: 'joke',
    text: 'Estaba yo en la playa y vino una ola... ¡y me llevó la cartera! Fui a la comisaría y dije: "Me han robado en la playa". Y me dijeron: "¿Quién ha sido?" Y yo: "¡El mar!"'
  },
  {
    id: 'c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e7f',
    type: 'joke',
    text: 'Me casé tres veces. La primera por amor, la segunda por dinero, y la tercera... ¡por no estar solo en el velatorio!'
  },
  {
    id: 'd4e5f6a7-b8c9-4d0e-af2a-3b4c5d6e7f8a',
    type: 'joke',
    text: 'Fui a comprar un loro y le pregunté al vendedor: "¿Habla?" Me dijo: "¡Más que usted!" Le compré y cuando llegué a casa no decía ni pío. Volví a la tienda y dije: "Este loro no habla". Y me contestó: "¡Claro, es que es mudo!"'
  },
  {
    id: 'e5f6a7b8-c9d0-4e1f-9a3b-4c5d6e7f8a9b',
    type: 'joke',
    text: 'Entré en un bar y pedí un café. El camarero me preguntó: "¿Solo?" Y le dije: "No, acompañado de una tostada, pecador"'
  },
  {
    id: 'f6a7b8c9-d0e1-4f2a-bb4c-5d6e7f8a9b0c',
    type: 'joke',
    text: 'Mi suegra es tan fea que cuando se mira al espejo, el espejo se tapa los ojos'
  },
  {
    id: 'a7b8c9d0-e1f2-4a3b-8c5d-6e7f8a9b0c1d',
    type: 'joke',
    text: 'Iba yo por la calle y me encontré una lámpara maravillosa. La froté y salió un genio que me dijo: "Te concedo tres deseos". Y yo le dije: "Quiero ser rico". Y me convirtió en Rico, mi vecino del quinto'
  },
  {
    id: 'b8c9d0e1-f2a3-4b4c-ad6e-7f8a9b0c1d2e',
    type: 'joke',
    text: 'Fui al dentista y me dijo: "Tiene usted una caries". Y yo le contesté: "¿Una? ¡Tengo un parking completo!"'
  },
  {
    id: 'c9d0e1f2-a3b4-4c5d-9e7f-8a9b0c1d2e3f',
    type: 'joke',
    text: 'Me paró la policía y me dijo: "Sople usted". Y yo: "¿Qué quiere que le cante?"'
  },
  {
    id: 'd0e1f2a3-b4c5-4d6e-bf8a-9b0c1d2e3f4a',
    type: 'joke',
    text: 'Llamé a urgencias y dije: "Mi mujer está de parto". Me preguntaron: "¿Es el primero?" Y contesté: "No, soy su marido"'
  },
  {
    id: 'e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b',
    type: 'joke',
    text: 'Entré en una farmacia y pedí algo para el dolor de cabeza. Me dieron una aspirina y le dije: "¿Solo una?" Y me contestaron: "Es que usted solo tiene una cabeza"'
  },
  {
    id: 'f2a3b4c5-d6e7-4f8a-9b0c-1d2e3f4a5b6c',
    type: 'joke',
    text: 'Mi mujer me dijo: "Cariño, ¿me quieres?" Y yo le contesté: "Claro que sí, pero ahora estoy ocupado"'
  },

  // Catchphrases (frases hechas)
  {
    id: 'a3b4c5d6-e7f8-4a9b-8c1d-2e3f4a5b6c7d',
    type: 'catchphrase',
    text: '¡Fistro pecador!'
  },
  {
    id: 'b4c5d6e7-f8a9-4b0c-ad2e-3f4a5b6c7d8e',
    type: 'catchphrase',
    text: 'No puedor'
  },
  {
    id: 'c5d6e7f8-a9b0-4c1d-9e3f-4a5b6c7d8e9f',
    type: 'catchphrase',
    text: 'Jarl'
  },
  {
    id: 'd6e7f8a9-b0c1-4d2e-bf4a-5b6c7d8e9f0a',
    type: 'catchphrase',
    text: '¡Por la gloria de mi madre!'
  },
  {
    id: 'e7f8a9b0-c1d2-4e3f-8a5b-6c7d8e9f0a1b',
    type: 'catchphrase',
    text: 'Hasta luego Lucas'
  },
  {
    id: 'f8a9b0c1-d2e3-4f4a-ab6c-7d8e9f0a1b2c',
    type: 'catchphrase',
    text: 'Condemor de la pradera'
  },
  {
    id: 'a9b0c1d2-e3f4-4a5b-9c7d-8e9f0a1b2c3d',
    type: 'catchphrase',
    text: 'Quietooor'
  },
  {
    id: 'b0c1d2e3-f4a5-4b6c-bd8e-9f0a1b2c3d4e',
    type: 'catchphrase',
    text: 'Gramenawer'
  },
  {
    id: 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f',
    type: 'catchphrase',
    text: 'Pecador de la pradera'
  },
  {
    id: 'd2e3f4a5-b6c7-4d8e-9f0a-1b2c3d4e5f6a',
    type: 'catchphrase',
    text: 'Torpedo'
  },
  {
    id: 'e3f4a5b6-c7d8-4e9f-8a1b-2c3d4e5f6a7b',
    type: 'catchphrase',
    text: 'Diodeno'
  },
  {
    id: 'f4a5b6c7-d8e9-4f0a-ab2c-3d4e5f6a7b8c',
    type: 'catchphrase',
    text: 'Al ataquerl'
  },
  {
    id: 'a5b6c7d8-e9f0-4a1b-9c3d-4e5f6a7b8c9d',
    type: 'catchphrase',
    text: 'Caballo blanco, caballo negroorl'
  },
  {
    id: 'b6c7d8e9-f0a1-4b2c-bd4e-5f6a7b8c9d0e',
    type: 'catchphrase',
    text: 'Tiene que ser un cohete espacial'
  }
];
