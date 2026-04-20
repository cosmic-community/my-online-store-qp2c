// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.image

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-500 to-brand-700 text-white overflow-hidden">
        {image && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={`${image.imgix_url}?w=1920&h=400&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="container-custom py-16 relative z-10">
          <nav className="text-sm text-brand-100 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            {' / '}
            <Link href="/categories" className="hover:text-white">Categories</Link>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{name}</h1>
          {description && (
            <p className="text-lg text-brand-50 max-w-2xl">{description}</p>
          )}
        </div>
      </section>

      <div className="container-custom py-10">
        <div className="mb-6">
          <p className="text-gray-600">{products.length} product{products.length !== 1 ? 's' : ''}</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}