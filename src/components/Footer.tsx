import { Facebook, Instagram, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl mb-6">Denim & Pearls</h2>
            <p className="text-white/70 font-light max-w-sm mb-8">
              Size-inclusive women's clothing boutique offering small through 4X, creating a personalized boutique shopping experience in the heart of Mount Dora.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pastel-pink hover:text-ink transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pastel-pink hover:text-ink transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3 text-white/70 font-light">
              <li><a href="#" className="hover:text-pastel-pink transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-pastel-pink transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-pastel-pink transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-pastel-pink transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-pastel-pink transition-colors">Shipping & Returns</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl mb-6">Join Our Newsletter</h3>
            <p className="text-white/70 font-light mb-4 text-sm">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-transparent border-b border-white/30 py-3 pr-10 text-sm focus:outline-none focus:border-pastel-pink transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70 hover:text-pastel-pink transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50 font-light">
          <p>&copy; {new Date().getFullYear()} Denim & Pearls Boutique. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
