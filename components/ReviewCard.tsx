import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from './StarRating'

export default function ReviewCard({ review, showProduct = false }: { review: Review; showProduct?: boolean }) {
  const title = getMetafieldValue(review.metadata?.review_title) || review.title
  const comment = getMetafieldValue(review.metadata?.comment)
  const customerName = getMetafieldValue(review.metadata?.customer_name)
  const verified = review.metadata?.verified_purchase
  const ratingRaw = review.metadata?.rating
  const rating = typeof ratingRaw === 'number' ? ratingRaw : parseInt(getMetafieldValue(ratingRaw) || '0', 10)
  const product = review.metadata?.product

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <StarRating rating={rating} />
        </div>
        {verified && (
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap">
            ✓ Verified
          </span>
        )}
      </div>
      {comment && (
        <p className="text-gray-700 text-sm mb-3 leading-relaxed">{comment}</p>
      )}
      <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
        <span className="font-medium">{customerName || 'Anonymous'}</span>
        {showProduct && product && (
          <span className="text-brand-600 font-medium">{product.title}</span>
        )}
      </div>
    </div>
  )
}