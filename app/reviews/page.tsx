import { getReviews, getMetafieldValue } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export const metadata = {
  title: 'Customer Reviews | My Online Store'
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  const ratingValues = reviews
    .map(r => {
      const rv = r.metadata?.rating
      return typeof rv === 'number' ? rv : parseInt(getMetafieldValue(rv) || '0', 10)
    })
    .filter(n => n > 0)

  const avgRating = ratingValues.length > 0
    ? ratingValues.reduce((a, b) => a + b, 0) / ratingValues.length
    : 0

  return (
    <div className="container-custom py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Customer Reviews</h1>
        <p className="text-gray-600">See what our customers are saying</p>
      </div>

      {reviews.length > 0 && avgRating > 0 && (
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-1">{avgRating.toFixed(1)}</div>
            <StarRating rating={Math.round(avgRating)} />
            <p className="text-sm text-gray-500 mt-1">{reviews.length} reviews</p>
          </div>
          <div className="flex-1 border-l border-gray-200 pl-6">
            <p className="text-gray-700">
              Our customers love shopping with us. Here's what they have to say about their experiences with our products.
            </p>
          </div>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <p className="text-gray-500">No reviews yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showProduct />
          ))}
        </div>
      )}
    </div>
  )
}