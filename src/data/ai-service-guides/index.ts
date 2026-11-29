import gemini from './gemini';
import chatgpt from './chatgpt';
import claude from './claude';
import grok from './grok';
import copilot from './copilot';
import muse from './muse';
import type { ServiceGuide } from './types';

export const serviceGuides = { gemini, chatgpt, claude, grok, copilot, muse } satisfies Record<string, ServiceGuide>;
export const serviceGuidePath = (id: keyof typeof serviceGuides) => `/ai/services/${id}/`;
