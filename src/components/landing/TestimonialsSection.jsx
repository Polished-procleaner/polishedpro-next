import TestimonialsCarousel from "./TestimonialsCarousel";
import { REVIEWS_API_URL } from "./data";

/**
 * Fetches the Google reviews on the server, from the same endpoint the old
 * home page testimonials used (design/TestimonialsSection.jsx), and hands
 * them to the client carousel. Cached for an hour so the page stays fast.
 * If the request fails, the carousel falls back to a single static review.
 */
async function getReviews() {
  try {
    const response = await fetch(REVIEWS_API_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const reviews = (data.reviews || []).filter((review) => review.comment?.trim());
    if (reviews.length === 0) return null;
    return {
      totalReviewCount: data.totalReviewCount ?? reviews.length,
      averageRating: data.averageRating ?? 5,
      reviews,
    };
  } catch {
    return null;
  }
}

export default async function TestimonialsSection() {
  const data = await getReviews();
  return <TestimonialsCarousel data={data} />;
}
