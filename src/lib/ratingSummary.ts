export interface RatingDistribution {
  average: number;
  totalReviews: number;
  breakdown: Record<number, number>;
}

export function computeRatingDistribution(ratings: number[]): RatingDistribution {
  if (!ratings.length) {
    return { average: 0, totalReviews: 0, breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } };
  }
  const breakdown: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const r of ratings) {
    const star = Math.max(1, Math.min(5, Math.round(r)));
    breakdown[star] = (breakdown[star] || 0) + 1;
    sum += r;
  }
  const average = Math.round((sum / ratings.length) * 10) / 10;
  return { average, totalReviews: ratings.length, breakdown };
}