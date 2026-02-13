
import React, { useState, useEffect } from 'react';
import { NavItem, Product } from './types';
import { NAV_ITEMS, PRODUCTS, FEATURES, GALLERY_IMAGES } from './constants';

const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState('Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Basic scroll spy logic
      const sections = NAV_ITEMS.map(item => item.name.toLowerCase());
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 200) {
            setActiveNav(section.charAt(0).toUpperCase() + section.slice(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="relative">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#home" className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-neutral-900' : 'text-neutral-900'}`}>
            SOLE<span className="text-orange-600">STYLE</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActiveNav(item.name)}
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${activeNav === item.name ? 'text-orange-600' : 'text-neutral-600'}`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-2xl" onClick={toggleMenu}>
            <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t absolute top-full left-0 right-0 p-6 flex flex-col space-y-4 shadow-xl">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.name);
                  setIsMenuOpen(false);
                }}
                className={`text-lg font-medium ${activeNav === item.name ? 'text-orange-600' : 'text-neutral-600'}`}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2071&auto=format&fit=crop" 
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Langkah Nyaman, <br /> 
              <span className="text-orange-400">Gaya Maksimal</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-neutral-100 font-light max-w-lg">
              Temukan koleksi eksklusif sepatu premium yang menggabungkan estetika modern dengan kenyamanan tanpa batas untuk setiap langkah Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#products" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-semibold transition-all text-center shadow-lg hover:shadow-orange-600/20">
                Lihat Koleksi
              </a>
              <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-semibold transition-all text-center">
                Kunjungi Toko
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-orange-100 rounded-full z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop" 
                alt="About SoleStyle" 
                className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs border border-neutral-100 hidden md:block">
                <p className="text-orange-600 font-bold text-3xl mb-1">12+</p>
                <p className="text-neutral-600 text-sm font-medium">Tahun melayani pelanggan dengan sepenuh hati.</p>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <span className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-4 block">Tentang Kami</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-neutral-900">Menciptakan Standar Baru dalam Kenyamanan Berjalan</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                SoleStyle didirikan dengan satu misi sederhana: menghadirkan sepatu berkualitas dunia ke depan pintu Anda. Kami percaya bahwa gaya tidak seharusnya mengorbankan kenyamanan.
              </p>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                Setiap pasang sepatu dalam koleksi kami dikurasi dengan ketat, mulai dari material kulit premium hingga teknologi sol yang mendukung anatomi kaki Anda. Komitmen kami adalah memberikan pengalaman berbelanja dan pelayanan purna jual yang tak tertandingi.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <i className="fa-solid fa-gem text-orange-600 text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 mb-1">Kualitas Premium</h4>
                    <p className="text-neutral-500 text-sm">Material pilihan terbaik untuk durabilitas tinggi.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <i className="fa-solid fa-headset text-orange-600 text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 mb-1">Pelayanan Prima</h4>
                    <p className="text-neutral-500 text-sm">Tim kami siap membantu setiap kebutuhan Anda.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-4 block">Koleksi Kami</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Pilihan Terbaik untuk Anda</h2>
            <p className="text-neutral-600">Jelajahi berbagai kategori sepatu yang kami tawarkan, mulai dari gaya kasual harian hingga sepatu formal untuk momen paling berharga Anda.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100">
                <div className="relative overflow-hidden h-72">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-neutral-800 shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-neutral-900 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                    <p className="text-orange-600 font-bold">{product.price}</p>
                  </div>
                  <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Why Choose Us */}
      <section id="collections" className="py-24 bg-neutral-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600 transform translate-x-1/2 -skew-x-12 hidden lg:block"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <span className="text-orange-400 font-bold tracking-widest uppercase text-sm mb-4 block">Keunggulan</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-10 leading-tight">Mengapa Memilih <br /> SoleStyle?</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
                {FEATURES.map((feature, idx) => (
                  <div key={idx} className="group">
                    <div className="bg-white/10 w-14 h-14 flex items-center justify-center rounded-2xl mb-6 group-hover:bg-orange-500 transition-all duration-300">
                      <i className={`fa-solid ${feature.icon} text-2xl`}></i>
                    </div>
                    <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop" className="rounded-2xl transform translate-y-8" alt="Feature 1" />
                <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop" className="rounded-2xl" alt="Feature 2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-4 block">Galeri Foto</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Suasana Toko Kami</h2>
            <p className="text-neutral-600">Kunjungi butik fisik kami dan rasakan kenyamanan saat mencoba langsung koleksi terbaik SoleStyle.</p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {GALLERY_IMAGES.map((img, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-2xl group shadow-lg">
                <img 
                  src={img} 
                  alt={`Gallery Image ${idx + 1}`} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-medium">Display Produk & Suasana Butik</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-5/12 bg-neutral-900 text-white p-12 md:p-16">
              <h2 className="text-4xl font-serif font-bold mb-8">Hubungi Kami</h2>
              <p className="text-neutral-400 mb-12">Punya pertanyaan atau ingin berkunjung? Tim kami siap melayani Anda dengan sepenuh hati.</p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-orange-600 w-12 h-12 flex items-center justify-center rounded-full shrink-0">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Alamat</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      Jl. Senopati No. 88, Kebayoran Baru, <br /> Jakarta Selatan, 12190
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-orange-600 w-12 h-12 flex items-center justify-center rounded-full shrink-0">
                    <i className="fa-brands fa-whatsapp text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">WhatsApp</h4>
                    <a href="https://wa.me/628123456789" className="text-orange-400 font-semibold hover:underline">+62 812-3456-789</a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-orange-600 w-12 h-12 flex items-center justify-center rounded-full shrink-0">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Jam Operasional</h4>
                    <p className="text-neutral-400 text-sm">Setiap Hari: 10:00 - 21:00 WIB</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-orange-600 w-12 h-12 flex items-center justify-center rounded-full shrink-0">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-neutral-400 text-sm">hello@solestyle.co.id</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-16 flex space-x-6">
                <a href="#" className="hover:text-orange-400 transition-colors"><i className="fa-brands fa-instagram text-2xl"></i></a>
                <a href="#" className="hover:text-orange-400 transition-colors"><i className="fa-brands fa-facebook text-2xl"></i></a>
                <a href="#" className="hover:text-orange-400 transition-colors"><i className="fa-brands fa-tiktok text-2xl"></i></a>
              </div>
            </div>
            
            <div className="lg:w-7/12 p-1 border-l">
              <div className="w-full h-full min-h-[500px] overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273617325253!2d106.8066550757279!3d-6.227599960986799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14e21970281%3A0x69176f2f9f1f0a!2sSenopati!5e0!3m2!1sid!2sid!4v1709456789012!5m2!1sid!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SoleStyle Store Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-100 py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <a href="#home" className="text-3xl font-serif font-bold tracking-tight mb-8 md:mb-0">
              SOLE<span className="text-orange-600">STYLE</span>
            </a>
          </div>
          
          <div className="border-t border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-400">
            <p>&copy; 2024 SoleStyle Indonesia. All rights reserved.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-neutral-900 transition-colors">Kebijakan Privasi</a>
              <a href="#" className="hover:text-neutral-900 transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
