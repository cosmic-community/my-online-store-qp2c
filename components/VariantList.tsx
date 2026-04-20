import { Variant } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function VariantList({ variants }: { variants: Variant[] }) {
  if (!variants || variants.length === 0) return null

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900">Available Variants</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {variants.map((variant) => {
          const name = getMetafieldValue(variant.metadata?.variant_name) || variant.title
          const size = getMetafieldValue(variant.metadata?.size)
          const color = getMetafieldValue(variant.metadata?.color)
          const stock = variant.metadata?.stock
          const priceAdj = variant.metadata?.price_adjustment
          const image = variant.metadata?.variant_image

          return (
            <div key={variant.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-brand-400 transition-colors">
              {image && (
                <img
                  src={`${image.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                  alt={name}
                  className="w-12 h-12 rounded-md object-cover"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">{name}</p>
                <div className="flex gap-2 text-xs text-gray-500 mt-0.5">
                  {size && <span>Size: {size}</span>}
                  {color && <span>Color: {color}</span>}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs">
                  {typeof stock === 'number' && (
                    <span className={stock > 0 ? 'text-green-600' : 'text-red-600'}>
                      {stock > 0 ? `${stock} in stock` : 'Out of stock'}
                    </span>
                  )}
                  {typeof priceAdj === 'number' && priceAdj !== 0 && (
                    <span className="text-gray-600">
                      {priceAdj > 0 ? '+' : ''}${priceAdj.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}