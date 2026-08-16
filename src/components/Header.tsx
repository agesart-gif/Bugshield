import { Link } from '@tanstack/react-router';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6]/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-widest text-stone-900">
              AGES ART
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link to="/catalogue" className="text-stone-600 hover:text-stone-900 transition-colors uppercase text-sm tracking-wider">
              Catalogue
            </Link>
            <Link to="/catalogue" search={{ filter: 'Categories' }} className="text-stone-600 hover:text-stone-900 transition-colors uppercase text-sm tracking-wider">
              Categories
            </Link>
            <Link to="/catalogue" search={{ filter: 'Materials' }} className="text-stone-600 hover:text-stone-900 transition-colors uppercase text-sm tracking-wider">
              Materials
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
             <Link to="/catalogue" className="text-stone-600 hover:text-stone-900">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
             </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
