import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { masterCategories, products } from '@/data/catalogue'
import { Search } from 'lucide-react'

// Define search params for the route
export const Route = createFileRoute('/catalogue')({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      filter: (search.filter as string) || undefined,
      q: (search.q as string) || undefined,
    }
  },
  component: CataloguePage,
})

function CataloguePage() {
  const { filter, q } = Route.useSearch()
  const navigate = useNavigate({ from: '/catalogue' })

  const [searchQuery, setSearchQuery] = useState(q || '')
  const [activeCategory, setActiveCategory] = useState(
    masterCategories.includes(filter || '') ? filter : 'All'
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate({
      search: {
        filter: activeCategory !== 'All' ? activeCategory : undefined,
        q: searchQuery || undefined,
      },
    })
  }

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category)
    navigate({
      search: {
        filter: category !== 'All' ? category : undefined,
        q: searchQuery || undefined,
      },
    })
  }

  const filteredProducts = useMemo(() => {
    let result = products

    if (activeCategory && activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory)
    }

    if (q) {
      const lowerQ = q.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQ) ||
          p.category.toLowerCase().includes(lowerQ) ||
          p.subcategory.toLowerCase().includes(lowerQ) ||
          p.material.toLowerCase().includes(lowerQ)
      )
    }

    return result
  }, [activeCategory, q])

  return (
    <div className="bg-[#faf9f6] min-h-screen">
      {/* Header Area */}
      <div className="bg-stone-900 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl md:text-5xl font-light text-white tracking-widest mb-4">
          CATALOGUE
        </h1>
        <p className="text-stone-400 text-sm md:text-base font-light tracking-wider uppercase mb-8">
          The complete master collection
        </p>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative flex items-center">
          <input
            type="text"
            placeholder="SEARCH PRODUCTS, MATERIALS, CATEGORIES..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-800 border border-stone-700 text-white placeholder-stone-500 px-6 py-4 rounded-none focus:outline-none focus:border-white transition-colors uppercase text-sm tracking-widest"
          />
          <button type="submit" className="absolute right-0 px-6 py-4 text-stone-400 hover:text-white transition-colors">
            <Search size={20} />
          </button>
        </form>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <h2 className="text-sm font-bold tracking-widest text-stone-900 mb-6 uppercase border-b border-stone-200 pb-2">
            Categories
          </h2>
          <ul className="space-y-3">
            <li>
              <button
                onClick={() => handleCategorySelect('All')}
                className={`text-sm text-left w-full transition-colors uppercase tracking-wider ${
                  activeCategory === 'All' ? 'text-stone-900 font-medium' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                All Products
              </button>
            </li>
            {masterCategories.map((category) => (
              <li key={category}>
                <button
                  onClick={() => handleCategorySelect(category)}
                  className={`text-xs text-left w-full transition-colors uppercase tracking-wider ${
                    activeCategory === category ? 'text-stone-900 font-medium' : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {category.replace(/^\d+\.\s*/, '')}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center text-xs font-semibold tracking-widest text-stone-500 uppercase border-b border-stone-200 pb-2">
            <span>Showing {filteredProducts.length} Results</span>
            {activeCategory !== 'All' && <span>{activeCategory.replace(/^\d+\.\s*/, '')}</span>}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-stone-500 tracking-widest uppercase">No products found matching your criteria.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategorySelect('All');
                }}
                className="mt-4 px-6 py-2 border border-stone-900 text-stone-900 text-xs font-semibold tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col bg-white">
                  <Link to="/product/$productId" params={{ productId: product.slug }} className="block aspect-square overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="bg-white text-stone-900 px-6 py-2 text-xs font-semibold tracking-widest uppercase shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        View Product
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-[10px] font-bold text-stone-400 tracking-widest uppercase mb-1">{product.material}</p>
                    <h3 className="text-sm font-medium tracking-wider text-stone-900 mb-2">{product.name}</h3>
                    <p className="text-xs text-stone-500 mb-6 line-clamp-2 flex-grow">{product.shortDescription}</p>
                    <div className="flex justify-between items-center mt-auto border-t border-stone-100 pt-4">
                       <Link to="/product/$productId" params={{ productId: product.slug }} className="text-xs font-semibold tracking-widest text-stone-900 uppercase hover:text-stone-500 transition-colors">
                         View
                       </Link>
                       <a href={`mailto:agesart2014@gmail.com?subject=Enquiry about ${product.name}`} className="text-xs font-semibold tracking-widest text-stone-900 uppercase hover:text-stone-500 transition-colors">
                         Enquire
                       </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
