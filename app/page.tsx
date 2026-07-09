import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface font-body-md overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <header className="docked full-width top-0 sticky z-50 bg-surface-container/90 backdrop-blur-md border-b border-outline-variant shadow-md">
        <div className="flex justify-between items-center px-margin-desktop py-4 w-full max-w-container-max mx-auto">
          <Link href="/" className="text-headline-md font-display-lg font-bold text-primary hover:opacity-90 transition-opacity">
            K2 Khao Daba Ke
          </Link>
          <nav className="hidden md:flex gap-8">
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/">Home</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Order Online</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-container-high rounded-full transition-all duration-300">search</button>
            <Link href="/order" className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold scale-95 active:scale-90 transition-transform flex items-center justify-center">
              Order Now
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Paneer Dish" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG8LKCwuisujJYncTZtUyW0v6LMwiqpNu2U92HKcHHAZHami7yy3scf575tWhElQpdLoY-wOGM7Xm3PsCvH8oVC5-ho3Wq0UtCbdPHzuNP0w0nnYmVi9KZ2G9siZBrkdKid4tkfPGLHFEwqRuTmU5UQ5ug29leQyUv3LbCs6yOSvFKabxoUTidFyYVsrJXum2BYWGsvWC1OO2-UwwbepWQoB4hxg6C2KPoIHL8lRfgS0fnKRYEdWjeaDlD7ze8ylwoOvsh8PVnfA0"
            />
            <div className="absolute inset-0 hero-gradient"></div>
            <div className="absolute inset-0 bg-surface-dim/40"></div>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-center items-start px-margin-desktop max-w-container-max mx-auto">
            <span className="text-secondary font-label-sm tracking-widest uppercase mb-4">Indo-Chinese Excellence</span>
            <h1 className="font-display-lg text-display-lg text-white max-w-2xl mb-6">
              Authentic Flavors, <br/>
              <span className="text-primary">Boldly Lucknowi.</span>
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-xl mb-10">
              Experience the best of Indo-Chinese and Indian Main Course in the heart of Indira Nagar. A culinary journey where tradition meets urban energy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/menu" className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold text-headline-md flex items-center gap-2 hover:bg-opacity-90 transition-all">
                View Menu
                <span className="material-symbols-outlined">restaurant_menu</span>
              </Link>
              <Link href="/order" className="border-2 border-secondary text-secondary px-8 py-4 rounded-xl font-bold text-headline-md hover:bg-secondary/10 transition-all flex items-center justify-center">
                Order Now
              </Link>
            </div>
          </div>
          {/* Floating scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-on-surface-variant opacity-60">
            <span className="text-label-sm font-label-sm">SCROLL</span>
            <div className="w-px h-12 bg-outline-variant relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-primary animate-bounce"></div>
            </div>
          </div>
        </section>

        {/* Our Specialities - Bento Grid */}
        <section className="py-24 px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display-lg text-headline-lg text-primary mb-2">Our Specialities</h2>
              <p className="text-on-surface-variant">Signature dishes that define our kitchen.</p>
            </div>
            <Link className="text-tertiary font-bold hover:underline flex items-center gap-1" href="/menu">
              Explore Full Menu <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-desktop h-auto md:h-[600px]">
            {/* Main Feature Card */}
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low border border-outline-variant">
              <img alt="Signature Spring Rolls" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU8A65Ovn5h6VwGLGcjaaafEGPQTw203gj135CuVttu9VwVJZ35fbgqWvDdeurUD-XmrS0qgHmLuTzFBG1PeQWLk8O_KKTDL6BX24xZAKLFkyxsBC6jmlVm6FCaQcx4f9LCsCN44SIysOWmOlkfFwWy5LVd8UWyt5OlL5qHAVtWQK7P_vEAz_iq1pG7ucXoQ7qucYcTmibmvpmXbjuJ1KkhFwP5KZI2jbSkAbep70UqsHtTHdJtaO18r2Ymavde-7KaWngX9PG6w4"/>
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-label-sm font-label-sm border border-primary/30">BEST SELLER</span>
                  <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-label-sm font-label-sm border border-secondary/30">VEG</span>
                </div>
                <h3 className="font-display-lg text-headline-lg text-white mb-2">Crunchy Spring Rolls</h3>
                <p className="text-on-surface-variant max-w-md">Perfectly golden, hand-rolled pastry filled with seasonal vegetables and served with our secret spicy dipping sauce.</p>
              </div>
            </div>
            
            {/* Secondary Cards */}
            <div className="md:col-span-4 flex flex-col gap-gutter-desktop">
              <div className="flex-1 group relative overflow-hidden rounded-xl bg-surface-container-low border border-outline-variant">
                <img alt="Chili Potatoes" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz7wvUOPQyKaIJP3pCf8FC0ExDMqdVF3DFgVwObJA8ktURbuTHp_Q_vTTF9r3fVHaiiRaN91A1DWb0MuB0-WhBXXPfKqnKd4dCaeNNbhbr-Syzc4_elljlNNUF7hLGiLFa1q4NlVo1nrOeUUBX8MC4gM_lbZUwVxFSdwFS34YoY8vy0PFaTWtgnR7qhfzUnvAOhpLcsGkyI9KTUSPIul9m-NdgOSonjeyslspRcZ8hoRYFZL66jTeMZB--fYxHYwk8e-_F9R3jZF4"/>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h4 className="font-display-lg text-headline-md text-white mb-1">Honey Chili Potato</h4>
                  <span className="text-secondary font-label-sm">₹220</span>
                </div>
              </div>
              <div className="flex-1 glass-panel border border-outline-variant rounded-xl p-6 flex flex-col justify-center">
                <h4 className="font-display-lg text-headline-md text-primary mb-4">Quick Bites</h4>
                <ul className="space-y-4">
                  <li className="flex items-center">
                    <span className="text-on-surface">Paneer Tikka</span>
                    <span className="dot-leader"></span>
                    <span className="text-secondary font-label-sm">₹280</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-on-surface">Veg Manchurian</span>
                    <span className="dot-leader"></span>
                    <span className="text-secondary font-label-sm">₹190</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-on-surface">Hakka Noodles</span>
                    <span className="dot-leader"></span>
                    <span className="text-secondary font-label-sm">₹180</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery & Experience */}
        <section className="bg-surface-container-lowest py-20">
          <div className="px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display-lg text-headline-lg text-white mb-6">Experience Bold Flavors <br/> At Your Doorstep</h2>
              <p className="text-body-lg text-on-surface-variant mb-8">
                Can't make it to Indira Nagar? We bring the sizzle of our kitchen directly to you. Fast delivery, fresh ingredients, and the same great taste.
              </p>
              <div className="flex items-center gap-8">
                <div className="flex flex-col gap-4">
                  <span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest">Our Delivery Partners</span>
                  <div className="flex gap-6 items-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                    <div className="px-6 py-3 bg-surface rounded-lg border border-outline-variant font-bold text-headline-md italic text-primary">Zomato</div>
                    <div className="px-6 py-3 bg-surface rounded-lg border border-outline-variant font-bold text-headline-md italic text-orange-500">Swiggy</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl group-hover:bg-primary/20 transition-all"></div>
              <div className="relative glass-panel rounded-3xl p-8 border border-outline-variant overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-headline-md font-display-lg text-secondary mb-6">Indira Nagar's Favorite</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <div>
                        <p className="text-white font-bold">Dine With Us</p>
                        <p className="text-on-surface-variant">10/10, Sector 10, Indira Nagar, Lucknow.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="material-symbols-outlined text-primary">call</span>
                      <div>
                        <p className="text-white font-bold">Call for Reservations</p>
                        <p className="text-secondary text-headline-md font-bold">09839011062</p>
                      </div>
                    </div>
                    <div className="pt-4">
                      <button className="w-full py-4 bg-surface-container-high border border-outline-variant rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-surface-bright transition-all">
                        Get Directions
                        <span className="material-symbols-outlined">directions</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Atmosphere */}
        <section className="h-[400px] w-full relative">
          <div 
            className="bg-cover bg-fixed bg-center w-full h-full" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOrkPeVSh9kyejZbbfflR4dFxdQo3CZKiP9tRCWrfp5bAa3Qma_sxE-UxzLVFaox01ra_Eg_L-x114T6yjtMDyN-OjflQh63au0Bmiot9UdKD0J5q5XwV-iXDEt9imnWHw14lwpLmsXZeabzMI3KBTbaN0nPhkfbB4HkBtpzu51FnTDIPKrb8eJEn19gh-Na1ek98xOLC4fEEKQYoq4WcdmTkoXu4jYFdwssptI7rZs7wmZJ_KC3ha2DcRRilwkWTT0JtVmx7TtCs')" }}
          ></div>
          <div className="absolute inset-0 bg-surface-dim/60 flex items-center justify-center text-center px-4">
            <div className="max-w-2xl">
              <h3 className="text-display-lg font-display-lg text-white mb-4 italic">"True food for the soul."</h3>
              <p className="text-secondary font-label-sm uppercase tracking-widest">— The K2 Kitchen Legacy</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-desktop max-w-container-max mx-auto">
          <div className="md:col-span-1">
            <div className="text-headline-md font-display-lg text-primary mb-6">K2 Khao Daba Ke</div>
            <p className="text-body-md font-body-md text-on-surface-variant opacity-80 mb-6">
              Authentic Indo-Chinese and Indian Main Course from the heart of Lucknow.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">share</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
            </div>
          </div>
          <div className="md:col-span-1">
            <h4 className="text-on-surface font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About Us</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Delivery Policy</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">Contact Us</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="text-on-surface font-bold mb-6">Business Hours</h4>
            <ul className="space-y-4 text-on-surface-variant text-body-md font-body-md">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>11 AM - 11 PM</span></li>
              <li className="flex justify-between"><span>Sat - Sun</span> <span>11 AM - 12 AM</span></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="text-on-surface font-bold mb-6">Newsletter</h4>
            <p className="text-body-md font-body-md text-on-surface-variant mb-4">Get updates on our weekly specials.</p>
            <div className="flex border border-outline-variant rounded-lg overflow-hidden">
              <input className="bg-surface-container-low border-none flex-1 px-4 py-2 focus:ring-1 focus:ring-primary text-on-surface" placeholder="Email Address" type="email"/>
              <button className="bg-primary text-on-primary px-4 py-2">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
        <div className="px-margin-desktop max-w-container-max mx-auto mt-16 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-label-sm font-label-sm text-on-surface-variant opacity-60">
            © 2024 K2 Khao Daba Ke. All rights reserved. 10/10, Sector 10, Indira Nagar, Lucknow.
          </p>
          <div className="flex gap-6 text-label-sm font-label-sm text-on-surface-variant opacity-60">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
