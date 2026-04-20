import Link from 'next/link'
import { getFeaturedProducts, getProducts, getCategories } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'

export default async function HomePage() {
  const [featured, allProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getProducts(),
    getCategories()
  ])

  const featuredProducts = featured.length > 0 ? featured : allProducts.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-500 to-brand-700 text-white">
        <div className="container-custom py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome to My Online Store
          </h1>
          <p className="text-xl md:text-2xl text-brand-50 mb-8 max-w-2xl mx-auto">
            Discover quality products, unbeatable prices, and exceptional service.
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-brand-600 font-semibold px-8 py-3 rounded-lg hover:bg-brand-50 transition-colors shadow-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="container-custom py-12">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <Link href="/categories" className="text-brand-600 font-medium hover:text-brand-700">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="container-custom py-12">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link href="/products" className="text-brand-600 font-medium hover:text-brand-700">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to shop?</h2>
          <p className="text-gray-300 text-lg mb-6">Browse our full catalog and find your new favorite.</p>
          <Link
            href="/products"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </section>
    </div>
  )
}