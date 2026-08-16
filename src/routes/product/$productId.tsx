import { Link, createFileRoute } from '@tanstack/react-router'
import { products } from '@/data/catalogue'
import { ChevronRight } from 'lucide-react'
import { useMemo } from 'react'

export const Route = createFileRoute('/product/$productId')({
  head: ({ loaderData }) => {
    const product = loaderData
    if (!product) return {}
    return {
      meta: [
        { title: `${product.name} - AGES ART` },
        { name: 'description', content: product.description },
        { name: 'keywords', content: `${product.name}, ${product.material}, ${product.category}, natural stone, ages art` }
      ]
    }
  },
  loader: async ({ params }) => {
    const product = products.find((p) => p.slug === params.productId)
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
  component: ProductPage,
})

function ProductPage() {
  const product = Route.useLoaderData()

  const relatedProducts = useMemo(() => {
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product.category, product.id])

  // Pre-fill enquiry text
  const enquirySubject = encodeURIComponent(`Enquiry: ${product.name}`)
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const enquiryBody = encodeURIComponent(`Hello AGES ART team,

I am interested in the following product:
Product Name: ${product.name}
Category: ${product.category}
Product Link: ${currentUrl}

Please provide more information regarding pricing and customization.
`)

  const whatsappUrl = `https://wa.me/919910287838?text=${encodeURIComponent(`Hi AGES ART, I want to enquire about ${product.name} (${product.category}).`)}`

  return (
    <div className="bg-[#faf9f6] min-h-screen pb-24">
      {/* Breadcrumbs */}
      <div className="border-b border-stone-200 bg-white">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center text-xs tracking-widest uppercase text-stone-500 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-stone-900 transition-colors">Home</Link>
          <ChevronRight size={12} className="mx-2" />
          <Link to="/catalogue" className="hover:text-stone-900 transition-colors">Catalogue</Link>
          <ChevronRight size={12} className="mx-2" />
          <Link to="/catalogue" search={{ filter: product.category }} className="hover:text-stone-900 transition-colors">{product.category.replace(/^\d+\.\s*/, '')}</Link>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-stone-900">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Product Section */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24">

          {/* Left: Images */}
          <div className="w-full lg:w-3/5">
            <div className="aspect-[4/3] bg-stone-100 mb-4 overflow-hidden relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map((i) => (
                 <div key={i} className="aspect-square bg-stone-100 overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                    <img src={product.image} alt={`${product.name} detail ${i}`} className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <p className="text-xs font-bold tracking-widest text-stone-500 uppercase mb-4">{product.material}</p>
            <h1 className="text-3xl md:text-4xl font-light text-stone-900 tracking-wider mb-6">{product.name}</h1>

            <p className="text-stone-600 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-6 mb-12 flex-grow">
              <div>
                <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase mb-3 border-b border-stone-200 pb-2">Product Information</h3>
                <dl className="grid grid-cols-3 gap-4 text-sm">
                  <dt className="text-stone-500">Material:</dt>
                  <dd className="col-span-2 text-stone-900 font-medium">{product.material}</dd>
                  <dt className="text-stone-500">Subcategory:</dt>
                  <dd className="col-span-2 text-stone-900">{product.subcategory}</dd>
                  <dt className="text-stone-500">Dimensions:</dt>
                  <dd className="col-span-2 text-stone-900">Custom Size Available</dd>
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-widest text-stone-900 uppercase mb-3 border-b border-stone-200 pb-2">Customization</h3>
                <ul className="flex flex-wrap gap-2 text-xs text-stone-600">
                  {product.customization.map((c, i) => (
                    <li key={i} className="bg-white border border-stone-200 px-3 py-1 rounded-full">{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-4">
               <a
                 href={`mailto:agesart2014@gmail.com?subject=${enquirySubject}&body=${enquiryBody}`}
                 className="w-full bg-stone-900 text-white text-center py-4 text-xs font-bold tracking-widest uppercase hover:bg-stone-800 transition-colors"
               >
                 Request Quote
               </a>
               <a
                 href={whatsappUrl}
                 target="_blank"
                 rel="noreferrer"
                 className="w-full bg-transparent border border-stone-900 text-stone-900 text-center py-4 text-xs font-bold tracking-widest uppercase hover:bg-stone-50 transition-colors flex items-center justify-center gap-2"
               >
                 Enquire on WhatsApp
               </a>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="max-w-4xl mx-auto space-y-16">
          <section>
            <h2 className="text-xl font-light tracking-widest text-stone-900 mb-6 uppercase text-center">About This Product</h2>
            <div className="bg-white p-8 md:p-12 shadow-sm text-stone-600 leading-relaxed font-light text-center">
              <p>
                Every {product.name.toLowerCase()} produced by AGES ART is a testament to our commitment to quality, craftsmanship, and timeless design. Sourced from the finest materials and meticulously shaped by skilled artisans, it stands as a premium addition to any architectural or interior space.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-widest text-stone-900 mb-6 uppercase text-center">Applications</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {product.applications.map((app, i) => (
                <span key={i} className="text-sm tracking-wider uppercase text-stone-500 border-b border-stone-300 pb-1 px-2">{app}</span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-widest text-stone-900 mb-6 uppercase text-center">How This Product Is Made</h2>
            <div className="flex flex-col md:flex-row items-center justify-between text-xs tracking-widest text-stone-400 uppercase font-bold gap-4 md:gap-0">
               <div className="flex flex-col items-center gap-2"><div className="w-12 h-12 rounded-full border-2 border-stone-200 flex items-center justify-center text-stone-900">1</div>Block Selection</div>
               <div className="hidden md:block flex-1 h-px bg-stone-200 mx-4"></div>
               <div className="flex flex-col items-center gap-2"><div className="w-12 h-12 rounded-full border-2 border-stone-200 flex items-center justify-center text-stone-900">2</div>Cutting & CNC</div>
               <div className="hidden md:block flex-1 h-px bg-stone-200 mx-4"></div>
               <div className="flex flex-col items-center gap-2"><div className="w-12 h-12 rounded-full border-2 border-stone-200 flex items-center justify-center text-stone-900">3</div>Hand Carving</div>
               <div className="hidden md:block flex-1 h-px bg-stone-200 mx-4"></div>
               <div className="flex flex-col items-center gap-2"><div className="w-12 h-12 rounded-full border-2 border-stone-200 flex items-center justify-center text-stone-900">4</div>Finishing</div>
            </div>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <h2 className="text-xl font-light tracking-widest text-stone-900 mb-8 uppercase border-b border-stone-200 pb-4">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                 <Link key={p.id} to="/product/$productId" params={{ productId: p.slug }} className="group">
                    <div className="aspect-square bg-white overflow-hidden mb-4">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <p className="text-[10px] font-bold text-stone-400 tracking-widest uppercase mb-1">{p.material}</p>
                    <h3 className="text-sm font-medium tracking-wider text-stone-900">{p.name}</h3>
                 </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
