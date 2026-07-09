import Link from 'next/link';

export default function MenuPage() {
  return (
    <div className="font-body-md text-body-md antialiased bg-surface text-on-surface overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <header className="bg-surface-container/90 backdrop-blur-md dark:bg-surface-container/90 docked full-width top-0 sticky z-50 border-b border-outline-variant shadow-md">
        <nav className="flex justify-between items-center px-margin-desktop py-4 w-full max-w-container-max mx-auto">
          <Link href="/" className="text-headline-md font-display-lg font-bold text-primary dark:text-primary hover:opacity-90 transition-opacity">
            K2 Khao Daba Ke
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/">Home</Link>
            <Link className="text-primary border-b-2 border-primary pb-1 font-bold text-body-md font-body-md" href="/menu">Menu</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Order Online</Link>
          </div>
          <Link href="/order" className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold scale-95 active:scale-90 transition-transform hover:bg-surface-container-high flex items-center justify-center">Order Now</Link>
        </nav>
      </header>

      <main className="relative">
        {/* Hero Section */}
        <section className="relative h-[60vh] overflow-hidden flex items-end">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" data-alt="High-resolution, appetizing close-up of sizzling Indo-Chinese chili paneer with vibrant red peppers and green chilies" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxUMr5JhoXopyed69fxgLeb9xAWb5AszC4Pzvra0sXfb2kgTdHStr1KxZeAcB12riT6LuyHWbeVOB_eeswGXQ60hoUCfIEi9JwsmOWFET1PCH_f-qHW-06naqxu7piLnnpf-PAanMBd6BTc5wUIbVZ_LwAxIagjvW1HvkuDxdQGfpE2GttPQGRKeen_A1MK1MCHluwa9fIqlaw0VFCl9VY38U5AjEVkwrxix1U_YuM-BBYMyFx9jg68ZQMWlClkQYtyw_KhBXFVb8"/>
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          <div className="relative z-10 px-margin-desktop pb-12 max-w-container-max mx-auto w-full">
            <div className="inline-flex items-center gap-2 bg-primary-container/20 border border-primary/30 px-3 py-1 rounded-full mb-4">
              <span className="material-symbols-outlined text-primary text-[18px]">local_fire_department</span>
              <span className="text-label-sm font-label-sm text-primary uppercase tracking-widest">Taste the Street Fusion</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface max-w-2xl">A Symphony of Spices &amp; Indo-Chinese Excellence</h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant mt-4 max-w-xl">From the heart of Lucknow to your plate, experience the boldest flavors of street gastronomy reimagined for the modern palate.</p>
          </div>
        </section>

        {/* Menu Categories Bento Grid */}
        <section className="px-margin-desktop py-12 max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-desktop">
            
            {/* Category 1: Chinese Starters */}
            <div className="md:col-span-8 glass-panel p-8 rounded-xl border border-outline-variant hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="font-headline-lg text-headline-lg text-primary">Chinese Starters</h2>
                  <p className="text-on-surface-variant text-body-md">Wok-fired perfection &amp; hand-folded momos</p>
                </div>
                <span className="material-symbols-outlined text-tertiary text-[40px]">temp_preferences_custom</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Spring Roll</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹90/160</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Honey Chilli Potato</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹140/250</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Veg. Manchurian (Dry)</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹110/200</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Chilli Paneer (Dry)</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹160/300</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Veg. Steam Momo (12 Pcs)</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹80</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Paneer Fried Momo (12 Pcs)</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹130</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">Kurkure Momos</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹150</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-body-md text-on-surface">K2 Special Roll</span>
                    <span className="leader-line"></span>
                    <span className="font-label-sm text-secondary">₹90</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Featured Image 1 */}
            <div className="md:col-span-4 rounded-xl overflow-hidden group relative">
              <img alt="Paneer Tikka" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG8LKCwuisujJYncTZtUyW0v6LMwiqpNu2U92HKcHHAZHami7yy3scf575tWhElQpdLoY-wOGM7Xm3PsCvH8oVC5-ho3Wq0UtCbdPHzuNP0w0nnYmVi9KZ2G9siZBrkdKid4tkfPGLHFEwqRuTmU5UQ5ug29leQyUv3LbCs6yOSvFKabxoUTidFyYVsrJXum2BYWGsvWC1OO2-UwwbepWQoB4hxg6C2KPoIHL8lRfgS0fnKRYEdWjeaDlD7ze8ylwoOvsh8PVnfA0"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-tertiary font-label-sm text-label-sm uppercase mb-1">Chef's Special</span>
                <h3 className="text-white font-headline-md text-headline-md">Paneer Tikka Masala</h3>
              </div>
            </div>

            {/* Category 2: Noodles & Rice */}
            <div className="md:col-span-4 glass-panel p-8 rounded-xl border border-outline-variant">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6">Wok Specialties</h2>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="font-body-md text-on-surface">Singapore Style Noodles</span>
                    <span className="text-label-sm text-on-surface-variant">Aromatic &amp; Spicy</span>
                  </div>
                  <span className="font-label-sm text-secondary">₹130/210</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-body-md text-on-surface">Veg. Hakka Noodles</span>
                  <span className="font-label-sm text-secondary">₹110/180</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-body-md text-on-surface">Garlic Fried Rice</span>
                  <span className="font-label-sm text-secondary">₹120/190</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-body-md text-on-surface">Paneer Fried Rice</span>
                  <span className="font-label-sm text-secondary">₹150/240</span>
                </div>
              </div>
            </div>
            
            {/* Category 3: Indian Main Course */}
            <div className="md:col-span-8 glass-panel p-8 rounded-xl border border-outline-variant relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-[120px] text-tertiary">dinner_dining</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Indian Main Course</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-tertiary font-label-sm text-label-sm uppercase mb-4 tracking-widest border-b border-outline-variant pb-2">Paneer Gravy</h3>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Matar Paneer</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹210/380</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Shahi Paneer</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹240/420</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Handi Paneer</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹230/400</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Paneer Lababdar</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹260/480</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-tertiary font-label-sm text-label-sm uppercase mb-4 tracking-widest border-b border-outline-variant pb-2">Mushroom &amp; Veg</h3>
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Mushroom Matar</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹220/390</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Mushroom Do Pyaza</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹240/430</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Jeera Rice</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹110/190</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-body-md text-on-surface">Veg. Biryani</span>
                      <span className="leader-line"></span>
                      <span className="font-label-sm text-secondary">₹220/380</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Category 4: Thalis - The Signature Platter */}
            <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop mt-8">
              <div className="bg-surface-container-high p-8 rounded-xl border border-outline-variant hover:scale-[1.02] transition-transform duration-300">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Nominal Thali</h3>
                  <span className="text-secondary font-label-sm text-label-sm bg-secondary/10 px-3 py-1 rounded-full">₹160</span>
                </div>
                <p className="text-on-surface-variant text-body-md mb-6">Perfect for a quick, wholesome lunch.</p>
                <ul className="space-y-3 text-body-md text-on-surface-variant">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check_circle</span> Paneer Gravy</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check_circle</span> Dal Fry</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check_circle</span> 4 Tawa Roti</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">check_circle</span> Rice, Salad &amp; Sweet</li>
                </ul>
              </div>
              <div className="bg-primary-container/10 p-8 rounded-xl border-2 border-primary/40 relative transform md:-translate-y-4">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-label-sm font-label-sm uppercase font-bold shadow-lg">Most Popular</div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Special Thali</h3>
                  <span className="text-secondary font-label-sm text-label-sm bg-secondary/10 px-3 py-1 rounded-full">₹240</span>
                </div>
                <p className="text-on-surface-variant text-body-md mb-6">The quintessential Indian dining experience.</p>
                <ul className="space-y-3 text-body-md text-on-surface-variant">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">stars</span> Paneer Gravy &amp; Mix Veg</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">stars</span> Dal Tadka</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">stars</span> 2 Baby Lachha Paratha</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">stars</span> Jeera Rice, Raita &amp; Sweet</li>
                </ul>
              </div>
              <div className="bg-surface-container-high p-8 rounded-xl border border-outline-variant hover:scale-[1.02] transition-transform duration-300">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Deluxe Thali</h3>
                  <span className="text-secondary font-label-sm text-label-sm bg-secondary/10 px-3 py-1 rounded-full">₹320</span>
                </div>
                <p className="text-on-surface-variant text-body-md mb-6">For those who want a bit of everything.</p>
                <ul className="space-y-3 text-body-md text-on-surface-variant">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">crown</span> Choice of 2 Paneer Curries</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">crown</span> Dal Makhani</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">crown</span> 2 Baby Naan &amp; Veg Biryani</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">crown</span> Raita, Papad, Salad &amp; 2 Sweets</li>
                </ul>
              </div>
            </div>
            
            {/* Featured Image 2 */}
            <div className="md:col-span-12 h-[380px] rounded-xl overflow-hidden relative mt-8">
              <img alt="Jeera Rice" className="w-full h-full object-cover object-[center_35%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArCZMep-6TlQVuQMULpeb2bbXSqbcq4YRCZwh7mVsyYQr0BDFKQikq3Zlcw9oJlbnISalMWaODPQCRDC2kvBm-fzEEFwLS4W3xl-Td5ZQRmbUYZzMrWK0w8DOhau1HescSRBx9kWRNdz7CiW8mwslptxpFThuH1OF7W8xJITVUa7HhtLzuP4ZZ8go9BmvMTBBdGSujkixoMXMEAe3AVyjDhikDX3ycu9CTAiksfvfl-sNQuo-cEtt7aqZh5nCe6kfesDdg-_41cKE"/>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center px-12">
                <div className="max-w-md">
                  <h3 className="text-primary font-display-lg text-display-lg mb-2">Jeera Rice</h3>
                  <p className="text-white text-body-lg">The perfect companion to our rich, aromatic curries. Long-grain Basmati tempered with cumin and ghee.</p>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant mt-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-desktop py-12 max-w-container-max mx-auto">
          <div className="col-span-1 md:col-span-2">
            <div className="text-headline-md font-display-lg text-primary mb-4">K2 Khao Daba Ke</div>
            <p className="text-on-surface-variant text-body-md max-w-sm mb-6">Crafting memories through authentic flavors. Lucknow's favorite destination for Indian and Chinese fusion cuisine.</p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-tertiary transition-colors">
                <span className="material-symbols-outlined">share</span>
              </button>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-tertiary transition-colors">
                <span className="material-symbols-outlined">location_on</span>
              </button>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-tertiary transition-colors">
                <span className="material-symbols-outlined">call</span>
              </button>
            </div>
          </div>
          <div>
            <h4 className="text-secondary font-label-sm text-label-sm uppercase tracking-widest mb-6">Quick Links</h4>
            <div className="flex flex-col gap-4">
              <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link>
              <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About Us</Link>
              <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Delivery Policy</Link>
              <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">Contact Us</Link>
            </div>
          </div>
          <div>
            <h4 className="text-secondary font-label-sm text-label-sm uppercase tracking-widest mb-6">Visit Us</h4>
            <p className="text-on-surface-variant text-body-md mb-2">10/10, Sector 10, Indira Nagar</p>
            <p className="text-on-surface-variant text-body-md mb-6">Lucknow, Uttar Pradesh</p>
            <h4 className="text-secondary font-label-sm text-label-sm uppercase tracking-widest mb-4">Open Hours</h4>
            <p className="text-on-surface-variant text-body-md">Mon - Sun: 11:00 AM - 11:30 PM</p>
          </div>
        </div>
        <div className="px-margin-desktop py-6 border-t border-outline-variant max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-label-sm font-label-sm text-on-surface-variant opacity-80">© 2024 K2 Khao Daba Ke. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary" href="#">Privacy Policy</a>
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
