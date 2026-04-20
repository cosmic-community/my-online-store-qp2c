// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getVariantsByProduct, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic'
import VariantList from '@/components/VariantList'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const [variants, reviews] = await Promise.all([
    getVariantsByProduct(product.id),
    getReviewsByProduct(product.id)
  ])

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const comparePrice = product.metadata?.compare_at_price
  const sku = getMetafieldValue(product.metadata?.sku)
  const image = product.metadata?.featured_image
  const gallery = product.metadata?.gallery || []
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const stockQty = product.metadata?.stock_quantity
  const category = product.metadata?.category

  const isOnSale = comparePrice && price && comparePrice > price

  // Calculate average rating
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
    <div className="container-custom py-8">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        {' / '}
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        {' / '}
        <span className="text-gray-900">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Images */}
        <div>
          {image && (
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
              <img
                src={`${image.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {gallery.slice(0, 4).map((img, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-brand-600 text-sm font-medium uppercase tracking-wide mb-2 hover:text-brand-700"
            >
              {category.title}
            </Link>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{name}</h1>

          {avgRating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={Math.round(avgRating)} />
              <span className="text-sm text-gray-600">
                {avgRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-3 mb-6">
            {price !== undefined && (
              <span className="text-3xl font-bold text-gray-900">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </span>
            )}
            {isOnSale && comparePrice && (
              <span className="text-xl text-gray-500 line-through">
                ${typeof comparePrice === 'number' ? comparePrice.toFixed(2) : comparePrice}
              </span>
            )}
            {isOnSale && (
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">SALE</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-6 text-sm">
            {inventoryStatus && (
              <span className={`px-3 py-1 rounded-full font-medium ${
                inventoryStatus === 'In Stock' ? 'bg-green-100 text-green-700' :
                inventoryStatus === 'Out of Stock' ? 'bg-red-100 text-red-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {inventoryStatus}
              </span>
            )}
            {typeof stockQty === 'number' && stockQty > 0 && (
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                {stockQty} available
              </span>
            )}
            {sku && (
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                SKU: {sku}
              </span>
            )}
          </div>

          {description && (
            <div className="prose max-w-none mb-6">
              <div
                className="text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
          )}

          <button
            disabled={inventoryStatus === 'Out of Stock'}
            className="w-full bg-brand-500 hover:bg-brand-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors mb-6"
          >
            {inventoryStatus === 'Out of Stock' ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {variants.length > 0 && <VariantList variants={variants} />}
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Customer Reviews ({reviews.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}