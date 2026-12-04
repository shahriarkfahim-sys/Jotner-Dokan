import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, collection, query, orderBy, getDocs, addDoc } from 'firebase/firestore';
import { Product, Review, ArtisanProfile } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Star, ShoppingCart, Heart, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { getProductById } from '../services/productService';
import { formatPrice } from '../lib/money';
import { useLang } from '../lib/i18n';
import { DEMO_REVIEWS, isSeededFixture } from '../lib/demoContent';
import DemoBadge from '../components/DemoBadge';

const SIZE_OPTIONS = ['Standard', 'Small', 'Medium', 'Large'];

export default function ProductDetails({ id: pageId }: { id?: string }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang } = useLang();
  const isBn = lang === 'bn';
  const [product, setProduct] = useState<Product | null>(null);
  const [artisan, setArtisan] = useState<ArtisanProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      if (!id) return;
      try {
        const productData = await getProductById(id);
        if (productData) {
          setProduct(productData);

          if (productData.artisanId && productData.artisanId !== 'jotner_collective') {
            const artisanSnap = await getDoc(doc(db, 'artisans', productData.artisanId));
            if (artisanSnap.exists()) {
              const a = { id: artisanSnap.id, ...artisanSnap.data() } as ArtisanProfile;
              if (!isSeededFixture(a.name)) setArtisan(a);
            }
          }

          if (!productData.id.startsWith('jotner-')) {
            const reviewsRef = collection(db, 'products', id, 'reviews');
            const q = query(reviewsRef, orderBy('createdAt', 'desc'));
            const reviewsSnap = await getDocs(q);
            setReviews(reviewsSnap.docs.map(d => ({ id: d.id, ...d.data() } as Review)));
          }
        }
        setLoading(false);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `products/${id}`);
      }
    }
    loadProduct();
  }, [id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) return;
    setIsSubmittingReview(true);
    try {
      const reviewData = {
        productId: id,
        userId: user.uid,
        userName: user.displayName || (isBn ? 'অতিথি' : 'Guest'),
        rating: newReview.rating,
        comment: newReview.comment,
        createdAt: Date.now(),
      };
      const docRef = await addDoc(collection(db, 'products', id, 'reviews'), reviewData);
      setReviews([{ id: docRef.id, ...reviewData }, ...reviews]);
      setNewReview({ rating: 5, comment: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `products/${id}/reviews`);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const t = {
    loading: isBn ? 'লোড হচ্ছে…' : 'Loading…',
    notFound: isBn ? 'পণ্যটি পাওয়া যায়নি।' : 'Product not found.',
    shop: isBn ? 'দোকান' : 'Shop',
    size: isBn ? 'সাইজ' : 'Size',
    qty: isBn ? 'পরিমাণ' : 'Quantity',
    addCart: isBn ? 'কার্টে যোগ করুন' : 'Add to cart',
    wishlist: isBn ? 'উইশলিস্ট' : 'Wishlist',
    maker: isBn ? 'এই পণ্যের শিল্পী' : 'The maker behind this',
    readStory: isBn ? 'শিল্পীদের গল্প পড়ুন' : 'Read artisan stories',
    newProduct: isBn ? 'নতুন পণ্য' : 'New product',
    noReviews: isBn ? 'এখনো কোনো রিভিউ নেই।' : 'No reviews yet.',
    reviewsTitle: isBn ? 'ক্রেতাদের মতামত' : 'Customer reviews',
    writeTitle: isBn ? 'আপনার মতামত লিখুন' : 'Share your experience',
    writePh: isBn ? 'আপনার মতামত লিখুন…' : 'Write your review…',
    post: isBn ? 'রিভিউ পাঠান' : 'Post review',
    posting: isBn ? 'পাঠানো হচ্ছে…' : 'Posting…',
    signInToReview: isBn ? 'রিভিউ দিতে সাইন ইন করুন।' : 'Sign in to leave a review.',
    signIn: isBn ? 'সাইন ইন' : 'Sign in',
  };

  if (loading) return <div className="pt-32 text-center text-brand-muted">{t.loading}</div>;
  if (!product) return <div className="pt-32 text-center text-brand-muted">{t.notFound}</div>;

  const hasReviews = product.reviewCount > 0;

  return (
    <div id={pageId} className="pt-12 pb-20 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-8">
          <Link to="/shop" className="hover:text-brand-primary">{t.shop}</Link>
          <span className="mx-2">/</span>
          <span className="text-brand-ink">{product.category}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-24">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="aspect-square rounded-3xl overflow-hidden bg-brand-sand"
            >
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(1).map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-brand-sand">
                    <img src={img} alt={`${product.name} ${i + 2}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-brand-ink mb-4 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6 text-sm text-brand-muted">
              {hasReviews ? (
                <>
                  <span className="flex text-brand-accent">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} fill={star <= Math.round(product.rating) ? 'currentColor' : 'none'} />
                    ))}
                  </span>
                  <span>{product.rating.toFixed(1)} ({product.reviewCount})</span>
                </>
              ) : (
                <span className="text-xs font-bold uppercase tracking-widest">{t.newProduct}</span>
              )}
            </div>

            <div className="text-3xl font-bold text-brand-ink mb-6">{formatPrice(product.price)}</div>

            <p className="text-lg text-brand-muted mb-10 leading-relaxed">{product.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_160px] gap-4 mb-10">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-muted mb-2">{t.size}</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full bg-white border border-brand-border rounded-xl px-4 py-3 text-sm font-bold text-brand-ink outline-none focus:border-brand-primary"
                >
                  {SIZE_OPTIONS.map(size => (
                    <option key={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-muted mb-2">{t.qty}</label>
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={selectedQuantity}
                  onChange={(e) => setSelectedQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full bg-white border border-brand-border rounded-xl px-4 py-3 text-sm font-bold text-brand-ink outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                type="button"
                onClick={() => {
                  addToCart(product, { size: selectedSize, quantity: selectedQuantity });
                  navigate('/cart');
                }}
                className="flex-[2] inline-flex items-center justify-center gap-3 rounded-full bg-brand-primary py-4 text-sm font-bold text-white hover:bg-brand-primary/90 transition-colors"
              >
                <ShoppingCart size={18} />
                <span>{t.addCart}</span>
              </button>
              <button type="button" className="flex-1 inline-flex items-center justify-center gap-3 rounded-full border border-brand-ink/20 py-4 text-sm font-bold text-brand-ink hover:border-brand-primary transition-colors">
                <Heart size={18} />
                <span>{t.wishlist}</span>
              </button>
            </div>

            {artisan && (
              <div className="bg-white p-8 rounded-3xl border border-brand-border">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-3">{t.maker}</p>
                <div className="flex items-center gap-5 mb-5">
                  <div className="w-16 h-16 rounded-full bg-brand-sand overflow-hidden">
                    {artisan.avatarUrl && <img src={artisan.avatarUrl} alt={artisan.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-ink">{artisan.name}</h4>
                    {artisan.location && <p className="text-xs text-brand-muted">{artisan.location}</p>}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Quote className="text-brand-accent shrink-0" size={20} />
                  <p className="text-sm text-brand-muted leading-relaxed">{artisan.story}</p>
                </div>
                <Link to="/artisan-stories" className="mt-5 inline-block text-sm font-bold text-brand-primary hover:underline">
                  {t.readStory}
                </Link>
              </div>
            )}
          </div>
        </div>

        <section className="bg-white rounded-3xl p-10 md:p-12 border border-brand-border">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-brand-ink mb-6">{t.reviewsTitle}</h2>
              {user ? (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <h4 className="font-bold text-brand-ink">{t.writeTitle}</h4>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setNewReview({ ...newReview, rating: star })} className="text-brand-accent">
                        <Star size={24} fill={star <= newReview.rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder={t.writePh}
                    className="w-full bg-brand-bg border border-brand-border rounded-2xl p-4 text-sm focus:outline-none focus:border-brand-primary min-h-[120px]"
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    required
                  />
                  <button id="submit-review-btn" disabled={isSubmittingReview} className="w-full rounded-full bg-brand-primary py-3 text-sm font-bold text-white disabled:opacity-50">
                    {isSubmittingReview ? t.posting : t.post}
                  </button>
                </form>
              ) : (
                <div className="p-6 bg-brand-bg rounded-2xl text-center">
                  <p className="text-sm text-brand-muted mb-4">{t.signInToReview}</p>
                  <Link to="/profile" className="inline-block rounded-full border border-brand-ink/20 px-6 py-2 text-sm font-bold text-brand-ink">{t.signIn}</Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-2 space-y-8">
              {reviews.length > 0 ? (
                reviews.map(review => (
                  <div key={review.id} className="pb-8 border-b border-brand-border last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sm text-brand-ink">{review.userName}</span>
                      <span className="text-xs text-brand-muted">{new Date(review.createdAt).toLocaleDateString(isBn ? 'bn-BD' : 'en-GB')}</span>
                    </div>
                    <div className="flex text-brand-accent mb-3">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star key={star} size={12} fill={star <= review.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                    <p className="text-brand-muted leading-relaxed">{review.comment}</p>
                  </div>
                ))
              ) : (
                <div className="space-y-6">
                  <DemoBadge />
                  <p className="text-brand-muted text-sm">{t.noReviews}</p>
                  {DEMO_REVIEWS.map(r => (
                    <div key={r.id} className="pb-6 border-b border-brand-border last:border-0">
                      <span className="font-bold text-sm text-brand-ink">{r.userName[lang]}</span>
                      <p className="text-brand-muted leading-relaxed mt-2">{r.comment[lang]}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
