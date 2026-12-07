export * from './exp/types';
export * from './exp/teaching';
export * from './exp/sup';
export * from './exp/exam';
export * from './exp/service';
import type { TimelineRole } from './exp/types';
import { TIMELINE_1 } from './exp/tl1';
import { TIMELINE_2 } from './exp/tl2';

export const ACADEMIC_TIMELINE: TimelineRole[] = [...TIMELINE_1, ...TIMELINE_2];
