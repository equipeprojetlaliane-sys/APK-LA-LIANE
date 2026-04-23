/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'quiz' | 'explorer' | 'master';
  unlockedAt?: number;
}

export type Tab = 'home' | 'play' | 'stories' | 'eco' | 'rangers' | 'admin';

export interface Animal {
  id: string;
  name: string;
  scientificName: string;
  habitat: 'forest' | 'mangrove' | 'savanna' | 'wetland' | 'ocean' | 'coast';
  status: 'protected' | 'endangered' | 'critically-endangered';
  description: string;
  funFact: string;
  icon: string;
  image: string;
  location?: { x: number; y: number };
  coords?: { lat: number; lng: number };
}

export interface MiniGame {
  id: string;
  title: string;
  description: string;
  image: string;
  color: string;
  isNew?: boolean;
}

export interface Park {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
  coords?: { lat: number; lng: number };
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  icon?: string;
  timestamp: number;
}
