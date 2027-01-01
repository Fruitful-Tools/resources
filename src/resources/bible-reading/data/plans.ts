import type { YearPlan } from './plan';
import { plan2025 } from './plan-2025';
import { plan2026 } from './plan-2026';

export const plans: YearPlan[] = [plan2026, plan2025];

/** Plans sorted newest first, matching the year tabs. */
export function plansNewestFirst(): YearPlan[] {
  return [...plans].sort((a, b) => b.year - a.year);
}

export function newestPlan(): YearPlan {
  return plansNewestFirst()[0]!;
}

export function planForYear(year: number): YearPlan | undefined {
  return plans.find((plan) => plan.year === year);
}
