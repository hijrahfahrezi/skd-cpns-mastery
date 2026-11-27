export interface CardReviewState {
  cardId: string;
  repetition: number;
  interval: number; // dalam hari
  easeFactor: number;
  nextReviewDate: string; // ISO date string (YYYY-MM-DD)
}

export type ReviewRating = 1 | 2 | 3 | 4; // 1: Lupa, 2: Sulit, 3: Ingat, 4: Sangat Mudah

export function calculateNextReview(
  current: CardReviewState | undefined,
  rating: ReviewRating,
  cardId: string
): CardReviewState {
  let repetition = current?.repetition ?? 0;
  let interval = current?.interval ?? 0;
  let easeFactor = current?.easeFactor ?? 2.5;

  if (rating < 3) {
    repetition = 0;
    interval = 1;
  } else {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 3;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetition += 1;
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (4 - rating) * (0.08 + (4 - rating) * 0.02))
  );

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  return {
    cardId,
    repetition,
    interval,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewDate: nextDate.toISOString().split('T')[0],
  };
}
