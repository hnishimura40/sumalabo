import type { IllustratedSteps } from '../../lib/ai-pictograms';

export type Source = readonly [label: string, url: string];

export interface ServiceGuide {
  headline: string;
  summary: string;
  fit: string;
  free: string;
  upgrade: string;
  conversation: { question: string; answer: string };
  features: {
    name: string;
    access: string;
    description: string;
    example: IllustratedSteps;
    sources: Source[];
  }[];
  plans: { name: string; price: string; use: string }[];
  pricingNote: string;
  pricingExtra?: { label: string; body: string };
  pricingSources: Source[];
  trial: { intro: string; prompt: string; checks: string[] };
  evidence?: { label: string; description: string; links?: Source[] };
  faqs: { question: string; answer: string; sources?: Source[] }[];
}
