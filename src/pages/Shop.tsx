import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Product } from '../types';
import { getAllProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../lib/i18n';

const CATEGORY_BN: Record<string, string> = { All: 'সব', 'Home Decor': 'হোম ডেকোর', Jewelry: 'গয়না', 'Daily Use': 'দৈনন্দিন ব্যবহার' };

const CATEGORIES = ['All', 'Home Decor', 'Jewelry', 'Daily Use'];

export default function Shop({ id }: { id?: string }) {
  const { lang } = useLang();
  const isBn = lang === 'bn';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    async function load() {
      const all = await getAllProducts();
      setProducts(all);
      setLoading(false);
    }
    load();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return b.createdAt - a.createdAt;
  });

  return (
    <div id={id} className="pt-32 pb-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-5xl font-bold text-brand-ink mb-4">{isBn ? 'সব পণ্য' : 'All products'}</h1>
          <p className="text-brand-muted max-w-xl">{isBn ? 'হোম ডেকোর ও দৈনন্দিন ব্যবহারের পণ্য, যা প্রতিবন্ধী শিল্পীদের হাতে তৈরি।' : 'Home décor and everyday products made by artisans with disabilities.'}</p>
        </header>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input 
              type="text" 
              placeholder={isBn ? 'পণ্য খুঁজুন…' : 'Search products…'} 
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white border border-brand-sand focus:outline-none focus:border-brand-olive transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4">
            <button 
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-brand-sand hover:border-brand-olive transition-all"
            >
              <SlidersHorizontal size={18} />
              <span className="text-sm font-medium">{isBn ? 'ফিল্টার' : 'Filters'}</span>
            </button>

            <div className="relative group">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-6 py-3 rounded-full bg-white border border-brand-sand hover:border-brand-olive transition-all text-sm font-medium outline-none pr-10"
              >
                <option value="newest">{isBn ? 'নতুন পণ্য' : 'Newest'}</option>
                <option value="price-low">{isBn ? 'দাম: কম থেকে বেশি' : 'Price: low to high'}</option>
                <option value="price-high">{isBn ? 'দাম: বেশি থেকে কম' : 'Price: high to low'}</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400" />
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-12 scrollbar-hide">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                selectedCategory === category 
                ? 'bg-brand-primary text-white shadow-md' 
                : 'bg-white text-brand-ink border border-brand-border hover:border-brand-primary'
              }`}
            >
              {isBn ? CATEGORY_BN[category] : category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="animate-pulse bg-white/50 rounded-[32px] aspect-[3/4.5]"></div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {filteredProducts.map(product => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[40px] border-2 border-dashed border-brand-sand">
            <h3 className="text-2xl font-bold text-brand-ink mb-2">{isBn ? 'কোনো পণ্য পাওয়া যায়নি' : 'No products found'}</h3>
            <p className="text-brand-muted">{isBn ? 'অনুসন্ধান বা ফিল্টার বদলে আবার চেষ্টা করুন।' : 'Try a different search or filter.'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
