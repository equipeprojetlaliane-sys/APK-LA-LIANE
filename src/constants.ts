/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Animal, Badge, MiniGame, Park } from './types';

export const ANIMALS: Animal[] = [
  {
    id: 'elephant',
    name: 'Eléphant de forêt',
    scientificName: 'Loxodonta cyclotis',
    habitat: 'forest',
    status: 'critically-endangered',
    description: "Plus petit que son cousin de la savane, l'éléphant de forêt est le jardinier secret du Gabon. Avec ses oreilles rondes et ses défenses droites pointant vers le bas, il se faufile facilement entre les arbres géants pour trouver ses fruits préférés.",
    funFact: "Les éléphants de forêt adorent le sel ! Ils utilisent leurs trompes pour creuser des trous profonds dans le sol afin de trouver des minéraux cachés dans la terre.",
    icon: '🐘',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA9_8P_lZeGNpu4jpW6QN9pHq8prWl1ZfVICeog16O8bYSTvxS7VkZ1TekYZ8R8-VGHYgm5whE3J4CuGvR2vXsYOkqW76kCmgxKqej9tHEAnPIA1RgMTXptBET14qzXSq_AdKiZMKG-6auppvSKY_MvmHqf0pJPe6C5X3ZestjoudgmZH_OJ0HcD349g4sDZTHL8kxS9kJOfY76Ja57S-XtRj1kcu2zIdJXsEHa83DPHz-qbPhZtuzng976cGhwIsPX1GAe7PMu_k',
    location: { x: 75, y: 30 },
    coords: { lat: 0.5667, lng: 12.8667 }
  },
  {
    id: 'gorilla',
    name: 'Gorille des Plaines',
    scientificName: 'Gorilla gorilla gorilla',
    habitat: 'forest',
    status: 'critically-endangered',
    description: "Le Gorille des Plaines est un habitant discret de la forêt tropicale. Il vit en groupe sous la protection d'un grand mâle au dos argenté.",
    funFact: "Savais-tu que le Gorille des Plaines adore manger des fruits juteux ?",
    icon: '🦍',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2gEUXWBJVBYjeySAcMFtCn8TxMS_n8DdmsliX1t456RTq7zr3jaZNwVVaOsf-4SYAtH6qwOIUrXTy678Mwv6bLrpQxKaHtxzfucIgv62tvxEBBosFTAb1hCgc7Dtr5TEbqFH6oiwdEwT6hhlRqkAScesND1ISN-yWNSeCye6dRH7iAoCHQDBgzN37490ApGG4D03giQ3vhsyBoPyfdCtFJyaAgihpk04LvjQ0aQ0WemiNYMnInnLH14jiWifTCj-B95C4J7AG1ek',
    location: { x: 45, y: 30 },
    coords: { lat: -2.4333, lng: 10.2167 }
  },
  {
    id: 'turtle',
    name: 'Tortue Luth',
    scientificName: 'Dermochelys coriacea',
    habitat: 'wetland',
    status: 'endangered',
    description: "La plus grande de toutes les tortues marines, elle vient pondre sur les plages du Gabon chaque année.",
    funFact: "Elle peut plonger à plus de 1000 mètres de profondeur !",
    icon: '🐢',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNm68GCEcaI33qNYs19YzK0SVXYFOUVbmVodFNvG8HVXExK9ttn4bCukpZsmESf36h4y7w_XhdWTLGxWaOWfRtyNpVnh56E9ZddmLr-_igwW90WBvzoWh61boIfeKEUuKJ6XdHA4sbjxUBfM1Oz9nISwcx5p7yaOjUH99YMLBlHkqJJDsXvkoTa0nRGx41FFyCPb9CIujpMYfmyDHKBDx2nGuqeMJI_oyDWI26pSoOTCkFpCLfIkUsxZG2pH33EVjwQaLzTLevCG8',
    location: { x: 15, y: 80 },
    coords: { lat: -3.4167, lng: 10.6500 }
  },
  {
    id: 'whale',
    name: 'Baleine à bosse',
    scientificName: 'Megaptera novaeangliae',
    habitat: 'ocean',
    status: 'protected',
    description: "Ces géants des mers visitent les eaux du Gabon pour se reproduire et mettre bas. Elles sont célèbres pour leurs chants mélodieux et leurs sauts impressionnants hors de l'eau.",
    funFact: "Les baleines à bosse parcourent des milliers de kilomètres depuis l'Antarctique pour rejoindre les eaux chaudes du Gabon !",
    icon: '🐋',
    image: 'https://images.unsplash.com/photo-1568430460590-4c1fe6997f6c?auto=format&fit=crop&q=80&w=800',
    location: { x: 5, y: 60 },
    coords: { lat: -2.7167, lng: 9.3833 }
  },
  {
    id: 'dolphin',
    name: 'Dauphin à bosse',
    scientificName: 'Sousa teuszii',
    habitat: 'coast',
    status: 'critically-endangered',
    description: "Ce dauphin discret vit très près des côtes et dans les estuaires. Il est timide et difficile à observer, préférant les eaux peu profondes.",
    funFact: "C'est l'un des dauphins les plus rares au monde, et le Gabon est l'un de ses derniers refuges !",
    icon: '🐬',
    image: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&q=80&w=800',
    location: { x: 5, y: 20 },
    coords: { lat: 0.1500, lng: 9.3000 }
  }
];

export const BADGES: Badge[] = [
  {
    id: 'quiz_beginner',
    title: 'Novice de la Savane',
    description: 'Compléter ton premier quiz.',
    icon: '🐣',
    category: 'quiz'
  },
  {
    id: 'quiz_master',
    title: 'Génie de la Jungle',
    description: 'Obtenir 100% de bonnes réponses à un quiz.',
    icon: '🎓',
    category: 'quiz'
  },
  {
    id: 'eco_warrior',
    title: 'Gardien Vert',
    description: 'Terminer le jeu Match Habitat.',
    icon: '🌿',
    category: 'explorer'
  },
  {
    id: 'memory_pro',
    title: 'Mémoire d\'Éléphant',
    description: 'Terminer le jeu de mémoire.',
    icon: '🐘',
    category: 'explorer'
  },
  {
    id: 'puzzle_master',
    title: 'Assembleur Royal',
    description: 'Finir le puzzle Jigsaw.',
    icon: '🧩',
    category: 'explorer'
  },
  {
    id: 'sound_expert',
    title: 'Oreille de Guépard',
    description: 'Réussir le jeu Cris des Animaux.',
    icon: '🐆',
    category: 'explorer'
  },
  {
    id: 'story_reader_1',
    title: 'Petit Lecteur',
    description: 'Découvrir ta première histoire d\'animal.',
    icon: '📖',
    category: 'explorer'
  },
  {
    id: 'story_reader_all',
    title: 'Rat de Bibliothèque',
    description: 'Lire toutes les histoires des animaux.',
    icon: '📚',
    category: 'master'
  },
  {
    id: 'eco_hero_1',
    title: 'Apprenti Héros',
    description: 'Compléter ton premier geste éco-responsable.',
    icon: '🌱',
    category: 'explorer'
  },
  {
    id: 'eco_hero_all',
    title: 'Eco-Champion',
    description: 'Réaliser tous les gestes éco-Héros.',
    icon: '🌎',
    category: 'master'
  }
];

export const MINI_GAMES: MiniGame[] = [
  {
    id: 'jigsaw',
    title: 'Puzzle Jigsaw',
    description: 'Reconstitue la photo secrète de la forêt.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeSSyEF7daa4cYeUG5TeJl6Ken0MRStlrVNMSF8BQ1mpAYfQFT1xm_aeyxoBEAiEihnYudBTfMqLV397qKIY1gVRYHQKJm9EaWpInH1yEShv5imye_9yrh4QR71lEFD6SVyLrTIS2ZiynZo7pE1FEH5rc4XoxQszaKeNkshsETSxMkpZ3oDCF3TcGvcGO5sIK7vRNXgx7IWI6DQiTFXm1cUZdMw21UVS0Vi_kTEw82fDNLBxCH4KFAHE-8a9Esj2KJkrT3LNVuRRo',
    color: 'bg-tertiary-container',
    isNew: true
  },
  {
    id: 'coloring',
    title: 'Match Habitat',
    description: 'Trouve où habitent les animaux du Gabon.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDycTOHc8e-ktkl8K9yxgylGJo5EftZhu_nxePJO6Zyg9Ey2j5Ke3YV078z9VI-z_rYTGWOKrhFT8iQD2iyBO8eueAjjyR5IbG4JCdsMm0x-lIICKq5L5gOsgOsQeBK5OMh_-mlNcBLwZHX2p2ssvuMQn3DdN8NVqzP9Nlre10okICV-P6ckdekU1-s8qy9fijbgrQ2He6Ryli1RTw_HLhrM7CQo13W5N42ELTM4cxaeJaEpewd3C07XPxbwOBcoPF-96TyudD7sEo',
    color: 'bg-yellow-400'
  },
  {
    id: 'puzzle',
    title: 'Mémoire',
    description: 'Retrouve les paires d\'animaux cachées.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb4a4X9lx2e2CE_bnURU5FVGHn1pRz4BAHBZqpvYJcIx2Pc0UdbHigUu5YkatehnxboizippkUE95S17zjVeeSIFywnJtO1q0do9F5ps37TnPyTA9mEZ59RKmSzPQA-JDcTTdtMpUg4UsTsqW57BrFcbkEKk2Sgyh-Iv-qQWT8yE3oKUlrLIpOtkZEZwcSTBYkgoTwQMOKPS00ud7pUzFl3F6_UH9Ctq7r8Jc5PLX1wKYIqs3OxKXBMsgaZQAIKsFEwTsh-IBFOKg',
    color: 'bg-secondary-container'
  },
  {
    id: 'quiz',
    title: 'Quiz des Explorateurs',
    description: 'Réponds aux questions et gagne des badges !',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCITL1yofcXgGpINH18rhy98LqhPXeHl3RI6478mi-82VFJJOBrMHDRiCPosnfYPyvJj-wR12jWO3JAQtguN2rwzvxcNbkVl5NG5TGZlLloq4jGUwuefnehUfZdADjFHcplClG8PHkw3FbKb02pdtb1-gwohJL5tPnnl0-3VjW0x3TgBJAj0-HuYzG2-z_n7lotJ7Loyw7MZ0AJUubAdJy_DfXhM0jDAHrryNtyZQrISjbZifKpBTkxWOEfFSRSHP-fvSxBR1AZM28',
    color: 'bg-primary-container'
  },
  {
    id: 'sounds',
    title: 'Cris des Animaux',
    description: 'Écoute bien et identifie quel animal se cache derrière ce cri.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb4a4X9lx2e2CE_bnURU5FVGHn1pRz4BAHBZqpvYJcIx2Pc0UdbHigUu5YkatehnxboizippkUE95S17zjVeeSIFywnJtO1q0do9F5ps37TnPyTA9mEZ59RKmSzPQA-JDcTTdtMpUg4UsTsqW57BrFcbkEKk2Sgyh-Iv-qQWT8yE3oKUlrLIpOtkZEZwcSTBYkgoTwQMOKPS00ud7pUzFl3F6_UH9Ctq7r8Jc5PLX1wKYIqs3OxKXBMsgaZQAIKsFEwTsh-IBFOKg',
    color: 'bg-secondary-container'
  }
];

export const PARKS: Park[] = [
  {
    id: 'loango',
    name: 'Loango Park',
    description: 'Où les éléphants surfent et les hippos nagent dans la mer !',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiiSRjFEB8VA8IqgIiZ_yhP94QgQeRHFVqm9p7K-JpYfvEBtIWle7MGU6FVJprKQx-aLWCnwUK90JqrQOVVduH8gCENeeMpQZ_QNYExW0QUjeil6fZRNS44I-nwONzLHBicKNJEgj0Es0Y90hf0zUKLc8BgXvf8tOYgP2y5JQAgAuKpcYyeaEoix40SlZSQYBp9BRWBJeOQzQX8flC2oDcWwakimaTYOH6fxpvOGLGe633bWEKIO1tW7Ml2XMx5o_OAAG13qtCGbM',
    color: 'bg-surface-container-high',
    coords: { lat: -2.3167, lng: 9.5333 }
  },
  {
    id: 'ivindo',
    name: 'Ivindo Falls',
    description: 'Des cascades majestueuses au cœur de la jungle millénaire.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb4a4X9lx2e2CE_bnURU5FVGHn1pRz4BAHBZqpvYJcIx2Pc0UdbHigUu5YkatehnxboizippkUE95S17zjVeeSIFywnJtO1q0do9F5ps37TnPyTA9mEZ59RKmSzPQA-JDcTTdtMpUg4UsTsqW57BrFcbkEKk2Sgyh-Iv-qQWT8yE3oKUlrLIpOtkZEZwcSTBYkgoTwQMOKPS00ud7pUzFl3F6_UH9Ctq7r8Jc5PLX1wKYIqs3OxKXBMsgaZQAIKsFEwTsh-IBFOKg',
    color: 'bg-[#E7F3EF]',
    coords: { lat: -0.0833, lng: 12.6333 }
  },
  {
    id: 'lope',
    name: 'Lopé Reserve',
    description: 'Un mélange unique de savane et de géants de la forêt tropicale.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIoZLMt7UNpwc-8CW5HOirCdLgg89k9EgKEiWZ5UXEnZQzJ-1VMKIG1Xdmi5XwKmjWlXJxoLTvWEKD4z4AqiUK9L3cXm93cWh1DFrcAbRW7J0OJqgteBXtlrKpPppDP3ghmUoRbkHqQBnGIcGsc933gMBMDBBEnPZ52cfVYuedBfsb5MzIOIIlfavj6vKC0o1e0e4Z9yT6FlMrshVfdkb7zxrzG1dIXv0IROZ06FX8DPm7EnkTd5fisCKsiyIaDomynUwVTqKhG9s',
    color: 'bg-[#FFF4E0]',
    coords: { lat: -0.5000, lng: 11.5000 }
  }
];

export const MASCOT_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQIcleo8TUrIhxCIK718scU6yBHd2QkSi4AAVguhGHIdzcY8A5pUD0WfrJP8bsmPdHtYpuTc--SuW0iOYFCA2aDS3BYGO0qh-hGknEFpXsxUqDO__h1dXli6RScg4C7DK-Ivi30iX1YAZISfUKomztLvizmYf3_gG-IDXRnur9g6SmCbbxVdWWkvKoWeLxeg2NUqrdezS3iFduSDl-NNKPhBywg-u8u8hhq9oivoFi6aHCS10lPjHRXNg2zxnymOalokCTaA6O2I8';
export const PLAYER_MASCOT = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQSh_FvV1AcIR-TQ73JS-uzgkKee8zRm7AWOUVXSYToRFb-Ovm_AhP5jwueI6A12gwU1xN0BorlBZkhs5i2bw1mU_ZYezWnjGEl_XCcAaWFSoxgN0ilueqtFLvJCA90TPevEWaVvZThqgv45VlHRqFQffP9FoP1pLIEsQPf8hgLrW6G7fecegg7sstfd_1R4Sl8Zuyga8MGV2uOEuxQNli55IEgPuhyEb7OudZdTuIT3QAVwI6DUMinDP3JhH5b9BMJiEeRrHsmYg';
export const GORILLA_PEEK = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2gEUXWBJVBYjeySAcMFtCn8TxMS_n8DdmsliX1t456RTq7zr3jaZNwVVaOsf-4SYAtH6qwOIUrXTy678Mwv6bLrpQxKaHtxzfucIgv62tvxEBBosFTAb1hCgc7Dtr5TEbqFH6oiwdEwT6hhlRqkAScesND1ISN-yWNSeCye6dRH7iAoCHQDBgzN37490ApGG4D03giQ3vhsyBoPyfdCtFJyaAgihpk04LvjQ0aQ0WemiNYMnInnLH14jiWifTCj-B95C4J7AG1ek';
export const RANGER_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAS9mJTnL9T8CpYBOwi3Md195AHFSVjtJ8tNQbL-NzHI7GoTM_msyS9rwy-306TVASikxR_qiYqzRoJ4jtPeC3f_JzLSK84mvCrOBFR1t94fkjg6xexOgrue3oG-UOIBue05-Gpw1jfkG7bb2rJfAb57j6VbpfbfjWMGhKX6zLfq7RxisN7oJIsfWGcbhdgoa4WMMGoVZfjiEZtUIWE91evd328MKdeotm9nzk1ufjGO5kQ8xPWlWOGjEmued9xHDhUJWtubP44n94';
export const MAP_BASE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuANSgfTO2Y-vm_yviC_d3qZn9wh-C_WD2bQbvniy8BFs34lGFWYdb_TovI8T36Zae_E9LTmM242GmwSU3oK5fYY8DuBOYe56UCjmwAp9qUKI8ySxsjQaT1j4DT78qmMfzf_nOX4TzaJhet7cn4dcTzwiSn0XVG1Y6oxz6ZT0QVa23oHdkuME8H7DBFbzD7JAUYSpLs94TIZE1sGD4i3TXLqT2jrApsezJV0ZmSHckK6F6h_R3Z_qBGQBaWyJ7cEAC0lSkHrURQrLXk';
