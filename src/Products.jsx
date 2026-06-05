import { SectionTitle } from "./components/SectionTitle";
import { ProductCard } from "./components/ProductCard";
import { FlashSale } from "./components/FlashSale";
import { NewsletterBox } from "./components/NewsletterBox";

// HALKAN WAXAA GABI AHAANBA LAGU SOO CELIYAY AFARTII ALAABOOD EE UU DUKAANKU LAHAA
const PRODUCTS_DATA = [
  { 
    id: 1, 
    name: "MacBook Pro M3", 
    price: 1599, 
    desc: "Incredibly powerful laptop featuring advanced graphics chip architecture.", 
    status: "new", 
    isFeatured: true, 
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400" 
  },
  { 
    id: 2, 
    name: "iPhone 15 Pro Max", 
    price: 1199, 
    desc: "Titanium casing, high-grade cinematic zoom camera, smart action button.", 
    status: "new", 
    isFeatured: false, 
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=400" 
  },
  { 
    id: 3, 
    name: "Sony WH-1000XM5", 
    price: 399, 
    desc: "Premium quality audio headphones with intelligent noise isolation algorithms.", 
    status: "out of stock", 
    isFeatured: false, 
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400" 
  },
  { 
    id: 4, 
    name: "Logitech G Pro Keyboard", 
    price: 149, 
    desc: "Ultra-fast mechanical switches customized specifically for esports athletes.", 
    status: "new", 
    isFeatured: false, 
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400" 
  },
];

const Products = () => (
  <>
    <section id="products" className="py-16 max-w-7xl mx-auto px-4">
      <SectionTitle title="Featured Products" subtitle="Our bestselling items picked for quality" />
      
      {/* grid-cols-4 kani waa kan ku qasbaya inay 4 saf wada galaan shaashadda */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS_DATA.map(prod => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </section>

    <div>
      <FlashSale/>
    </div>

    <NewsletterBox/>
  </>
);

export default Products;