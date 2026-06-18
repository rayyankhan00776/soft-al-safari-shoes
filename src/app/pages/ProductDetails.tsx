import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, ArrowLeft, ArrowRight, Share2, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// Dummy data source that matches what we had in FeaturedProducts
const allProducts = [
  {
    id: 'f1',
    name: 'Najd Classic Loafer',
    nameAr: 'حذاء نجد الكلاسيكي',
    metadata: 'Handcrafted Leather',
    metadataAr: 'جلد مصنوع يدوياً',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1641893843833-a006778dc00b?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1641893843833-a006778dc00b?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
    ],
    description: 'A timeless piece of craftsmanship inspired by the architectural heritage of Najd. Every pair is meticulously hand-stitched by master artisans using premium full-grain leather that molds to your feet over time.',
    descriptionAr: 'قطعة خالدة من الحرفية مستوحاة من التراث المعماري لنجد. يُخاط كل زوج يدوياً بدقة على يد حرفيين مهرة باستخدام جلد طبيعي كامل الحبوب يتشكل على قدميك بمرور الوقت.',
    features: ['Premium Full-Grain Leather', 'Hand-stitched construction', 'Breathable leather lining', 'Cushioned footbed', 'Durable leather sole with rubber insert'],
    featuresAr: ['جلد طبيعي فاخر', 'بنية مخيطة يدوياً', 'بطانة جلدية قابلة للتنفس', 'نعل داخلي مبطن', 'نعل جلدي متين مع ملحق مطاطي']
  },
  {
    id: 'f2',
    name: 'Oasis Oxford',
    nameAr: 'أكسفورد الواحة',
    metadata: 'Premium Suede',
    metadataAr: 'شامواه فاخر',
    price: 1400,
    image: 'https://images.unsplash.com/photo-1668069226492-508742b03147?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1668069226492-508742b03147?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Elegance meets everyday comfort. The Oasis Oxford redefines formal footwear with luxurious Italian suede and a surprisingly lightweight construction.',
    descriptionAr: 'الأناقة تلتقي بالراحة اليومية. يعيد حذاء أكسفورد الواحة تعريف الأحذية الرسمية بشامواه إيطالي فاخر وبنية خفيفة الوزن بشكل مدهش.',
    features: ['Italian Suede', 'Lightweight sole', 'Waxed laces', 'Ergonomic insole'],
    featuresAr: ['شامواه إيطالي', 'نعل خفيف الوزن', 'أربطة مشمعة', 'نعل داخلي مريح']
  },
];

const getProduct = (id: string) => allProducts.find(p => p.id === id) || allProducts[0];

export const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isRtl, addToCart, toggleFavorite, favorites } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  
  const product = getProduct(id || 'f1');
  const isFav = favorites.includes(product.id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);

  const sizes = [40, 41, 42, 43, 44, 45, 46];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert(isRtl ? 'يرجى اختيار المقا��' : 'Please select a size');
      return;
    }
    
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between mb-8 text-sm">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            {isRtl ? 'العودة' : 'Back'}
          </button>
          
          <div className="flex items-center gap-2 text-muted-foreground font-light text-xs uppercase tracking-widest">
            <span className="hover:text-primary cursor-pointer transition-colors">{isRtl ? 'الرئيسية' : 'Home'}</span>
            <span>/</span>
            <span className="hover:text-primary cursor-pointer transition-colors">{isRtl ? 'المجموعة' : 'Collection'}</span>
            <span>/</span>
            <span className="text-foreground font-medium">{isRtl ? product.nameAr : product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Images */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 md:gap-6 h-fit">
            
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto scrollbar-hide py-2 md:py-0 w-full md:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-24 md:w-full md:h-32 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-300 ${selectedImage === idx ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <ImageWithFallback src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="w-full aspect-[4/5] md:aspect-auto md:h-[700px] rounded-3xl overflow-hidden bg-muted/30 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback 
                    src={product.images[selectedImage]} 
                    alt={isRtl ? product.nameAr : product.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              
              <button 
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-background/30 backdrop-blur-md rounded-full text-foreground/80 hover:text-red-500 transition-all duration-300 hover:scale-110 shadow-lg border border-white/10"
              >
                <Heart className={`w-5 h-5 transition-all duration-500 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 flex flex-col pt-4 md:pt-10">
            <div className="mb-8 border-b border-border/50 pb-8">
              <span className="text-primary text-xs uppercase tracking-[0.3em] font-medium mb-4 block">
                {isRtl ? product.metadataAr : product.metadata}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-4 leading-tight">
                {isRtl ? product.nameAr : product.name}
              </h1>
              <div className="text-2xl font-serif text-foreground/90 tracking-wide">
                SAR {product.price.toLocaleString()}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed font-light mb-10 text-lg">
              {isRtl ? product.descriptionAr : product.description}
            </p>

            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <span className="text-sm font-medium text-foreground uppercase tracking-widest">{isRtl ? 'المقاس (أوروبي)' : 'Size (EU)'}</span>
                <button className="text-xs text-muted-foreground hover:text-primary underline-offset-4 hover:underline transition-colors uppercase tracking-widest">
                  {isRtl ? 'دليل المقاسات' : 'Size Guide'}
                </button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 rounded-xl border text-sm font-medium transition-all duration-300 ${
                      selectedSize === size 
                        ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105' 
                        : 'border-border/60 hover:border-primary/50 text-foreground hover:bg-card'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mb-12">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 py-4 font-medium transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl flex items-center justify-center gap-3 relative overflow-hidden ${
                  added 
                    ? 'bg-green-600 text-white' 
                    : 'bg-foreground text-background hover:bg-primary hover:shadow-[0_10px_30px_rgba(214,185,140,0.3)]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    {isRtl ? 'تمت الإضافة' : 'Added to Cart'}
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    {t.actions.addToCart}
                  </>
                )}
              </button>
              
              <button className="w-14 h-14 shrink-0 rounded-xl border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors hover:bg-card">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Accordion / Details */}
            <div className="space-y-6 pt-8 border-t border-border/50">
              <div>
                <h3 className="text-sm font-medium uppercase tracking-widest text-foreground mb-4 flex items-center gap-4">
                  {isRtl ? 'التفاصيل والميزات' : 'Details & Features'}
                  <div className="h-px flex-1 bg-border/50"></div>
                </h3>
                <ul className="space-y-3">
                  {(isRtl ? product.featuresAr : product.features)?.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0 mt-2"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};