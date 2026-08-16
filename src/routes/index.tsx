import { Link, createFileRoute } from '@tanstack/react-router'
import { masterCategories, products } from '@/data/catalogue'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="bg-[#faf9f6]">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Fallback pattern/color if no image */}
           <div className="w-full h-full bg-gradient-to-br from-stone-800 to-stone-950 mix-blend-multiply"></div>
           <img src="/placeholder.png" alt="Natural Stone Background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-widest mb-6">
            AGES ART
          </h1>
          <h2 className="text-xl md:text-2xl font-light text-stone-300 tracking-wider mb-8 uppercase">
            Premium Natural Stone, Art & Architecture
          </h2>
          <p className="text-stone-400 text-lg md:text-xl font-light mb-12 max-w-3xl mx-auto leading-relaxed">
            Explore natural stone products, architectural elements, handcrafted objects, furniture, sculpture, temples, landscape products, custom manufacturing and global stone supply.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/catalogue"
              className="px-8 py-4 bg-white text-stone-900 text-sm font-semibold tracking-widest uppercase hover:bg-stone-200 transition-colors w-full sm:w-auto text-center"
            >
              Explore Catalogue
            </Link>
            <a
              href="mailto:agesart2014@gmail.com"
              className="px-8 py-4 bg-transparent border border-white text-white text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-stone-900 transition-colors w-full sm:w-auto text-center"
            >
              Request an Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-[90rem] mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-light tracking-widest text-stone-900 mb-4">MASTER CATEGORIES</h2>
          <div className="h-px w-24 bg-stone-900 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {masterCategories.map((category) => {
             // Find a product from this category to get an image
             const categoryProduct = products.find(p => p.category === category);
             const image = categoryProduct?.image || '/placeholder.png';
             // Clean name for display (e.g. remove "01. ")
             const displayName = category.replace(/^\d+\.\s*/, '');

             return (
              <div key={category} className="group flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow">
                <Link to="/catalogue" search={{ filter: category }} className="block aspect-[4/3] overflow-hidden">
                  <img
                    src={image}
                    alt={displayName}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-grow items-center text-center">
                  <h3 className="text-lg font-medium tracking-wider text-stone-900 mb-3">{displayName}</h3>
                  <p className="text-sm text-stone-500 mb-6 flex-grow">Premium selection of {displayName.toLowerCase()}.</p>
                  <Link
                    to="/catalogue"
                    search={{ filter: category }}
                    className="inline-block text-xs font-semibold tracking-widest uppercase border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors"
                  >
                    Explore
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  )
}
