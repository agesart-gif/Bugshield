import { Link } from '@tanstack/react-router';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16 border-t border-stone-800 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold tracking-widest text-white mb-6">AGES ART</h3>
            <p className="text-sm mb-2">FROM EARTH TO ART.</p>
            <p className="text-sm">FROM QUARRY TO ARCHITECTURE.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white mb-4 uppercase">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: <a href="mailto:agesart2014@gmail.com" className="hover:text-white transition-colors">agesart2014@gmail.com</a></li>
              <li>Phone: <a href="tel:+919910287838" className="hover:text-white transition-colors">+91-9910287838</a></li>
              <li>WhatsApp: <a href="https://wa.me/919910287838" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">+91-9910287838</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white mb-4 uppercase">Locations</h4>
            <ul className="space-y-2 text-sm">
              <li>Head Office: Delhi, India</li>
              <li>Manufacturing: Rajasthan, India</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white mb-4 uppercase">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalogue" className="hover:text-white transition-colors">Catalogue</Link></li>
              <li><a href="https://www.agesart.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Official Website</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          &copy; {new Date().getFullYear()} AGES ART. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
