import Link from 'next/link';

export default function OrderPage() {
  return (
    <div className="bg-surface-dim text-on-surface min-h-screen">
      {/* TopNavBar */}
      <nav className="docked full-width top-0 sticky z-50 bg-surface-container/90 backdrop-blur-md dark:bg-surface-container/90 border-b border-outline-variant shadow-md">
        <div className="flex justify-between items-center px-margin-desktop py-4 w-full max-w-container-max mx-auto">
          <Link href="/" className="text-headline-md font-display-lg font-bold text-primary dark:text-primary hover:opacity-90 transition-opacity">
            K2 Khao Daba Ke
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/">Home</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About</Link>
            <Link className="text-primary border-b-2 border-primary pb-1 font-bold text-body-md font-body-md" href="/order">Order Online</Link>
          </div>
          <Link href="/order" className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-bold scale-95 active:scale-90 transition-transform hover:bg-surface-container-high flex items-center justify-center">
            Order Now
          </Link>
        </div>
      </nav>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl">
            <h1 className="text-headline-lg-mobile md:text-display-lg font-display-lg mb-6 leading-tight">
              Cravings Delivered to Your Doorstep.
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Experience the bold, fiery flavors of authentic Indo-Chinese street food from the comfort of your home. Whether you're in the mood for spicy manchurian or creamy paneer tikka, we've got you covered.
            </p>
          </div>
        </section>

        {/* Main Content Area */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-24 relative z-20 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop">
            {/* Order Channels Column (Bento Style) */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-desktop">
              {/* Online Partners */}
              <div className="bg-surface-container-high/40 backdrop-blur-[20px] border border-outline-variant/10 p-8 rounded-xl shadow-2xl flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-4xl">delivery_dining</span>
                  <h2 className="text-headline-md font-display-lg">Order via Our Partners</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Zomato Button */}
                  <a className="group relative overflow-hidden bg-[#E23744] hover:bg-[#c12f3a] transition-all duration-300 p-6 rounded-lg flex flex-col items-center justify-center gap-3 text-white shadow-lg transform hover:-translate-y-1" href="https://www.zomato.com/" target="_blank" rel="noreferrer">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="font-display-lg text-headline-md">Zomato</span>
                    <span className="text-label-sm font-label-sm uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">Order on Zomato</span>
                    <span className="material-symbols-outlined absolute bottom-4 right-4 text-white/30 group-hover:text-white transition-colors">arrow_outward</span>
                  </a>
                  {/* Swiggy Button */}
                  <a className="group relative overflow-hidden bg-[#FC8019] hover:bg-[#e67316] transition-all duration-300 p-6 rounded-lg flex flex-col items-center justify-center gap-3 text-white shadow-lg transform hover:-translate-y-1" href="https://www.swiggy.com/" target="_blank" rel="noreferrer">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="font-display-lg text-headline-md">Swiggy</span>
                    <span className="text-label-sm font-label-sm uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">Order on Swiggy</span>
                    <span className="material-symbols-outlined absolute bottom-4 right-4 text-white/30 group-hover:text-white transition-colors">arrow_outward</span>
                  </a>
                </div>
              </div>

              {/* Direct Takeaway */}
              <div className="bg-surface-container-high p-8 rounded-xl border border-outline-variant flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
                  </div>
                  <div>
                    <h3 className="text-headline-md font-display-lg text-secondary">Direct Takeaway</h3>
                    <p className="text-body-md text-on-surface-variant">Prefer to pick up? Call ahead to skip the line.</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <a className="flex items-center gap-3 text-display-lg font-display-lg text-on-surface hover:text-primary transition-colors" href="tel:09839011062">
                    <span className="material-symbols-outlined text-primary">call</span>
                    09839011062
                  </a>
                  <span className="text-label-sm font-label-sm text-on-surface-variant">Available: 11:00 AM - 11:00 PM</span>
                </div>
              </div>
            </div>

            {/* Featured Imagery Column */}
            <div className="lg:col-span-5 grid grid-rows-2 gap-gutter-desktop">
              <div className="relative rounded-xl overflow-hidden shadow-2xl group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz7wvUOPQyKaIJP3pCf8FC0ExDMqdVF3DFgVwObJA8ktURbuTHp_Q_vTTF9r3fVHaiiRaN91A1DWb0MuB0-WhBXXPfKqnKd4dCaeNNbhbr-Syzc4_elljlNNUF7hLGiLFa1q4NlVo1nrOeUUBX8MC4gM_lbZUwVxFSdwFS34YoY8vy0PFaTWtgnR7qhfzUnvAOhpLcsGkyI9KTUSPIul9m-NdgOSonjeyslspRcZ8hoRYFZL66jTeMZB--fYxHYwk8e-_F9R3jZF4"/>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/90 via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="bg-primary/20 text-primary text-label-sm font-label-sm px-3 py-1 rounded-full w-fit mb-3">BEST SELLER</span>
                  <h3 className="text-headline-md font-display-lg">Crispy Chilli Baby Corn</h3>
                  <p className="text-secondary font-label-sm text-label-sm">₹249</p>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-2xl group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG8LKCwuisujJYncTZtUyW0v6LMwiqpNu2U92HKcHHAZHami7yy3scf575tWhElQpdLoY-wOGM7Xm3PsCvH8oVC5-ho3Wq0UtCbdPHzuNP0w0nnYmVi9KZ2G9siZBrkdKid4tkfPGLHFEwqRuTmU5UQ5ug29leQyUv3LbCs6yOSvFKabxoUTidFyYVsrJXum2BYWGsvWC1OO2-UwwbepWQoB4hxg6C2KPoIHL8lRfgS0fnKRYEdWjeaDlD7ze8ylwoOvsh8PVnfA0"/>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/90 via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="bg-tertiary/20 text-tertiary text-label-sm font-label-sm px-3 py-1 rounded-full w-fit mb-3">CHEF'S SPECIAL</span>
                  <h3 className="text-headline-md font-display-lg">K2 Signature Paneer</h3>
                  <p className="text-secondary font-label-sm text-label-sm">₹329</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick View Menu Highlights */}
        <section className="bg-surface-container-lowest py-24">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-display-lg font-display-lg mb-4">Craving Something Else?</h2>
                <p className="text-body-lg text-on-surface-variant">A few favorites that go perfectly with your main course.</p>
              </div>
              <Link href="/menu" className="border border-outline text-on-surface px-8 py-3 rounded-full font-bold hover:bg-surface-container transition-colors flex items-center justify-center">
                View Full Menu
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
              {/* Menu Item 1 */}
              <div className="bg-surface-container-high/40 backdrop-blur-[20px] border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgDnHbIAgsLR_Fbc08SCgB_DkzTE5yVnsmp1AvhOsaptEUkSxzN1Pktju9D6anzo0WjEJb1lvqgjqeeL0vvZtkXVz465b51lUfHXi1OXtZ8sUfNTDO2ppszdetjPltUj_urOGbePknA_tojOqxGt27Vk0EodgiuY2reoYm9sgaO7HgdEfH5ZNdhLxa9ekHCo5kXJnGhp7RRkXTqy1ajq516DQJUainOYVQVAJTof-nhm5xUNDXcydNqtQtrOg41S4voP1ILCt2O4o"/>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-headline-md font-display-lg">Veg Spring Rolls</h4>
                    <span className="text-secondary font-label-sm text-label-sm">₹189</span>
                  </div>
                  <p className="text-body-md text-on-surface-variant mb-6">Crispy wrappers filled with wok-tossed julienned vegetables.</p>
                  <div className="flex gap-2">
                    <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-0.5 rounded border border-green-500/20">VEG</span>
                    <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20">POPULAR</span>
                  </div>
                </div>
              </div>
              {/* Menu Item 2 */}
              <div className="bg-surface-container-high/40 backdrop-blur-[20px] border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTM2t4ZX1w9BFd_kqNc5yp714QbTGOhyWs9sPRZsFyelZIePCN3Zex-gDaFFCNYUzL1X6KnMg9nmT_0r5fEwzpUIhipbxzNbIt63tPVR9CWmH8ARAsiBxczwG1I3J2gsSq39UBhTT7LS6tFHS4pQMM_cVLzS-mOEI_NsuIb7342kwsFy6szf0lslMHHugw6mSiyreAKbkEx3rR5BfO4zZKRqO94bVOERJZsPuti2RivR0HJ2scwt9su9zxHXH_s3Fg-xgnwDoBpyw"/>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-headline-md font-display-lg">Chicken Manchurian</h4>
                    <span className="text-secondary font-label-sm text-label-sm">₹289</span>
                  </div>
                  <p className="text-body-md text-on-surface-variant mb-6">Succulent chicken balls in our secret spicy-tangy soy sauce.</p>
                  <div className="flex gap-2">
                    <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded border border-red-500/20">NON-VEG</span>
                    <span className="bg-tertiary/10 text-tertiary text-[10px] font-bold px-2 py-0.5 rounded border border-tertiary/20">SPICY</span>
                  </div>
                </div>
              </div>
              {/* Menu Item 3 */}
              <div className="bg-surface-container-high/40 backdrop-blur-[20px] border border-outline-variant/10 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8KPv-p0A9naS5S-0ALvu4kEYWarpdci8Gq2RP752cSDBREiA9Ug4C_gJp4gGCbARUqxzzL41wluV_ht1_UUbukcKVV0azULxeCQ6RfpWmwJCUrG3uYSbDvcdbth4jhzv90A4c9lJ2mYdYxYobyzm6LlT9HhcZtQWVsTS66ydE5qRnZXJbtFs2ws-zwAeMQyWfxXPbgUtfXj1xfOCe0X80EPYnhmJnXW2l7YgCaa3C9a7AqEOo0DMtwzsHRMVbu95V9tgqgZU99vc"/>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-headline-md font-display-lg">Veg Hakka Noodles</h4>
                    <span className="text-secondary font-label-sm text-label-sm">₹219</span>
                  </div>
                  <p className="text-body-md text-on-surface-variant mb-6">Traditional wok-tossed noodles with farm-fresh vegetables.</p>
                  <div className="flex gap-2">
                    <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-0.5 rounded border border-green-500/20">VEG</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col gap-4">
            <div className="text-headline-md font-display-lg text-primary">K2 Khao Daba Ke</div>
            <p className="text-body-md font-body-md text-on-surface-variant opacity-80">
              Bringing the soul of Indo-Chinese street food to your plate since 2020. Quality ingredients, bold spices.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-secondary font-bold">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About Us</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Order Online</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Delivery Policy</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-secondary font-bold">Contact</h4>
            <p className="text-on-surface-variant text-body-md font-body-md">10/10, Sector 10, Indira Nagar,<br/>Lucknow, Uttar Pradesh</p>
            <p className="text-on-surface-variant text-body-md font-body-md">Phone: 09839011062</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-secondary font-bold">Hours</h4>
            <p className="text-on-surface-variant text-body-md font-body-md">Mon - Sun: 11:00 AM - 11:30 PM</p>
            <div className="flex gap-4 mt-2">
              <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">face_nod</span></a>
              <a className="text-on-surface-variant hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">photo_camera</span></a>
            </div>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-desktop mt-12 pt-8 border-t border-outline-variant/30 flex justify-between items-center flex-wrap gap-4">
          <p className="text-label-sm font-label-sm text-on-surface-variant opacity-60">© 2024 K2 Khao Daba Ke. All rights reserved. 10/10, Sector 10, Indira Nagar, Lucknow.</p>
          <div className="flex gap-6">
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
