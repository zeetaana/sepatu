
import { NavItem, Product, Feature } from './types';

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Collections', href: '#collections' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Cloud Runner X',
    category: 'Sepatu Olahraga',
    description: 'Teknologi bantalan udara untuk performa lari maksimal.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 1.299.000'
  },
  {
    id: 2,
    name: 'Urban Classic Loafer',
    category: 'Sepatu Formal',
    description: 'Kulit sapi premium dengan desain abadi untuk profesional.',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 2.450.000'
  },
  {
    id: 3,
    name: 'Minimalist White',
    category: 'Sepatu Kasual',
    description: 'Sneakers putih bersih untuk tampilan santai yang elegan.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 899.000'
  },
  {
    id: 4,
    name: 'Velvet Rose Heel',
    category: 'Sepatu Wanita',
    description: 'Sentuhan kemewahan untuk acara malam spesial Anda.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 1.750.000'
  },
  {
    id: 5,
    name: 'Nomad Leather Sandal',
    category: 'Sandal',
    description: 'Kenyamanan ekstra untuk petualangan santai di akhir pekan.',
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 450.000'
  },
  {
    id: 6,
    name: 'Trail Blazer',
    category: 'Sepatu Olahraga',
    description: 'Didesain khusus untuk medan berat dan aktivitas outdoor.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop',
    price: 'Rp 1.550.000'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Produk Original',
    description: 'Kami menjamin keaslian 100% untuk setiap pasang sepatu yang Anda beli.',
    icon: 'fa-certificate'
  },
  {
    title: 'Kenyamanan Utama',
    description: 'Teknologi sol ergonomis yang dirancang untuk penggunaan sepanjang hari.',
    icon: 'fa-feather'
  },
  {
    title: 'Model Terkini',
    description: 'Koleksi yang selalu diperbarui mengikuti tren fashion global.',
    icon: 'fa-bolt'
  },
  {
    title: 'Layanan Ramah',
    description: 'Tim konsultan kami siap membantu Anda menemukan ukuran dan model yang tepat.',
    icon: 'fa-heart'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1000&auto=format&fit=crop',
  'https://cf.shopee.co.id/file/sg-11134201-22120-9j1uq4o6mlkveb',
  'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop'
];
