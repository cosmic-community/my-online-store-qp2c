import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProductCard({ product }: { product: Product }) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = product.metadata?.price
  const comparePrice = product.metadata?.compare_at_price
  const image = product.metadata?.featured_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const category = product.metadata?.category

  const isOnSale = comparePrice && price && comparePrice > price
  const isOutOfStock = inventoryStatus === 'Out of Stock'

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {image && (
            <img
              src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          {isOnSale && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              SALE
            </span>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-gray-900 text-sm font-bold px-4 py-2 rounded">
                Out of Stock
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          {category && (
            <p className="text-xs text-brand-600 font-medium mb-1 uppercase tracking-wide">
              {category.title}
            </p>
          )}
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2 mb-2">
            {name}
          </h3>
          <div className="flex items-baseline gap-2">
            {price !== undefined && (
              <span className="text-lg font-bold text-gray-900">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </span>
            )}
            {isOnSale && comparePrice && (
              <span className="text-sm text-gray-500 line-through">
                ${typeof comparePrice === 'number' ? comparePrice.toFixed(2) : comparePrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}