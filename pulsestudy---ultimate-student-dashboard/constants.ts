
import type { Rank } from './types';

export const ranks: Rank[] = [
  { name: 'CALIBRATING', min: 0, max: 499, badge: '#A9A9A9', icon: '—' },
  { name: 'IRON', min: 500, max: 999, badge: '#a19d94', icon: 'I' },
  { name: 'BRONZE', min: 1000, max: 1499, badge: '#cd7f32', icon: 'B' },
  { name: 'SILVER', min: 1500, max: 1999, badge: '#c0c0c0', icon: 'S' },
  { name: 'GOLD', min: 2000, max: 2499, badge: '#ffd700', icon: 'G' },
  { name: 'PLATINUM', min: 2500, max: 3499, badge: '#e5e4e2', icon: 'P' },
  { name: 'DIAMOND', min: 3500, max: 4499, badge: '#b9f2ff', icon: 'D' },
  { name: 'MASTER', min: 4500, max: 5999, badge: '#800080', icon: '★' },
  { name: 'GRANDMASTER', min: 6000, max: 8999, badge: '#B22222', icon: '✪' },
  { name: 'LEGEND', min: 9000, max: 999999, badge: '#ff4500', icon: '⚡' }
];

export const AI_SYSTEM_INSTRUCTION = "You are an expert academic tutor named 'Pulse'. Your goal is to help students understand complex topics by providing clear, concise, and friendly explanations. Break down answers into simple steps. Avoid jargon where possible, or explain it if necessary. Keep responses helpful and encouraging.";
