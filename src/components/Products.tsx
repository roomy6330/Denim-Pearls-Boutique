import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const products = [
  { id: 1, name: "Boutique Exclusive Top", sizes: ["S", "M", "L", "XL", "2X"], category: "Tops", image: "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/642819678_122174727068830232_5184123273951347228_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeHfwV7XZ8WgWa22ZtXrNbwEpzaa0QhzTqCnNprRCHNOoM_eA09WrA3k_DbM1mHqLGxFS8ejgmhXT2WGWcrQm5Ni&_nc_ohc=OmQpuUa2Ov8Q7kNvwHpV6jf&_nc_oc=Ado5dIbk4JvFl2PNWu-4paVPx0GPOYekft1WPNIcbrn8ek_N82_FfgxqHNgbxH8YRBY&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=pecAFRJYfGmy7UIjxHATqw&_nc_ss=7a3a8&oh=00_AfyjgSuoifZz2wjrUcg7Xg0JGV5vwbRhLygRK6HGEIz41g&oe=69D1B4B0" },
  { id: 2, name: "Collection Piece 1", sizes: ["S", "M", "L", "XL"], category: "Dresses", image: "https://i.ibb.co/MDP3qb9P/612235883-18103360561752469-2125788244677016181-n.jpg" },
  { id: 3, name: "Collection Piece 2", sizes: ["S", "M", "L", "XL"], category: "Tops", image: "https://i.ibb.co/qM0Tccbm/612583093-18103849252752469-3641257287858221847-n.jpg" },
  { id: 4, name: "Collection Piece 3", sizes: ["S", "M", "L", "XL"], category: "Dresses", image: "https://i.ibb.co/WWZBJhCf/613126644-18103849243752469-1823047739109142540-n.jpg" },
  { id: 5, name: "Collection Piece 4", sizes: ["S", "M", "L", "XL"], category: "Outerwear", image: "https://i.ibb.co/Cs9RHDDS/645475803-122174725832830232-7285764729232322944-n.jpg" },
  { id: 6, name: "Collection Piece 5", sizes: ["S", "M", "L", "XL"], category: "Bottoms", image: "https://i.ibb.co/tT3j7h5k/645023619-122174725916830232-3166933072742392328-n.jpg" },
  { id: 7, name: "Collection Piece 6", sizes: ["S", "M", "L", "XL"], category: "Dresses", image: "https://i.ibb.co/VYTQfWFR/645409835-122174726714830232-8938078283508883105-n.jpg" },
];

const categories = ["All", "Dresses", "Tops", "Bottoms", "Outerwear"];

export function Products() {
  const [filter, setFilter] = useState("All");

  const filteredProducts = filter === "All" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            className="font-serif text-4xl md:text-5xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Curated Collections
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm tracking-wide transition-colors ${
                  filter === cat 
                    ? "bg-ink text-white" 
                    : "bg-paper text-ink hover:bg-pastel-pink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-paper">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-ink px-6 py-2 rounded-full text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Quick View
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                    <p className="text-sm text-ink/60 mb-2">Sizes: {product.sizes.join(", ")}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
