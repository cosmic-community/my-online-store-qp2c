# My Online Store

![App Preview](https://imgix.cosmicjs.com/9619b9d0-3c73-11f1-b186-117430a97b22-autopilot-photo-1505740420928-5e560c06d30e-1776660256216.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern e-commerce storefront built with Next.js 16 and Cosmic CMS. Features products, categories, variants, and customer reviews with a beautiful, responsive design.

## Features

- 🏠 Dynamic homepage with featured products and categories
- 🛍️ Complete product catalog with detail pages
- 🏷️ Category filtering and browsing
- ⭐ Customer reviews with star ratings
- 🎨 Product variants (size, color, etc.)
- 📱 Fully responsive design
- ⚡ Server-side rendering for fast page loads
- 🎯 SEO-optimized pages

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e5aec41e803e708f6acf92&clone_repository=69e5afc71e803e708f6acfdb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
> 
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, variants, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic
- **SDK**: @cosmicjs/sdk
- **Runtime**: Bun

## Getting Started

### Prerequisites

- Bun installed
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

Visit `http://localhost:3000` to see your store.

## Cosmic SDK Examples

```typescript
// Fetch all products with connected categories
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch reviews for a product
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with four Cosmic object types:
- **Categories**: Organize products
- **Products**: Full catalog with pricing and inventory
- **Variants**: Product options (size, color)
- **Reviews**: Customer feedback with ratings

## Deployment

Deploy to Vercel or Netlify. Set environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->