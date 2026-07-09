import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-background selection:bg-primary-container selection:text-white min-h-screen">
      {/* TopNavBar */}
      <header className="bg-surface-container/90 backdrop-blur-md dark:bg-surface-container/90 docked full-width top-0 sticky z-50 border-b border-outline-variant shadow-md">
        <nav className="flex justify-between items-center px-margin-desktop py-4 w-full max-w-container-max mx-auto">
          <Link href="/" className="text-headline-md font-display-lg font-bold text-primary dark:text-primary tracking-tight hover:opacity-90 transition-opacity">
            K2 Khao Daba Ke
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/">Home</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link>
            <Link className="text-primary border-b-2 border-primary pb-1 font-bold text-body-md font-body-md" href="/about">About</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Order Online</Link>
          </div>
          <Link href="/order" className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-bold text-body-md scale-95 active:scale-90 transition-transform hover:brightness-110 flex items-center justify-center">
            Order Now
          </Link>
        </nav>
      </header>

      <main className="relative">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="relative z-10 px-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 mb-4 rounded bg-tertiary-container/20 text-tertiary font-label-sm text-label-sm uppercase tracking-widest border border-tertiary-container/30">Since 2012</span>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-6 leading-tight">
                Our Story: From Passion to <span className="text-primary">Plate</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                K2 Khao Daba Ke isn't just a restaurant; it's a culinary journey born in the heart of Lucknow. We believe in the power of authentic spices, slow-cooked goodness, and the joy of a shared meal.
              </p>
            </div>
          </div>
        </section>

        {/* Passion Section with Bento Layout */}
        <section className="py-24 px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-desktop">
            {/* Large Story Card */}
            <div className="md:col-span-7 bg-surface-container-high/40 backdrop-blur-[20px] border border-outline-variant/10 p-10 rounded-xl flex flex-col justify-center">
              <h2 className="font-display-lg text-headline-lg text-primary mb-6">A Legacy of Flavors</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                What started as a small passion project has evolved into one of Indira Nagar's most beloved food destinations. Our founders sought to bridge the gap between traditional Indian thalis and the vibrant, bold flavors of street-style Indo-Chinese cuisine.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                Every spice mix is hand-blended, every vegetable is locally sourced, and every thali is plated with the same care we would give to our own families. It's about "Daba Ke Khao" – eat to your heart's content.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
                  <span className="text-label-sm font-label-sm text-on-surface">DINE-IN EXPERIENCE</span>
                </div>
                <div className="flex items-center gap-2 border-l border-outline-variant pl-4">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>takeout_dining</span>
                  <span className="text-label-sm font-label-sm text-on-surface">TAKEAWAY &amp; DELIVERY</span>
                </div>
              </div>
            </div>

            {/* Featured Image 1 */}
            <div className="md:col-span-5 rounded-xl overflow-hidden group relative h-full min-h-[400px]">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A high-quality, close-up photograph of a traditional Indian thali served at K2 Khao Daba Ke." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0uAPuIHWEjFkOriQpENvwl6ynYWKU4T-n6L4R-gSDssowhtgwvi49r6ITiqvSQfEbnkax0_TmzXfuSsw-JKF_dCe2C-MXVlJ1c8UQqQ0g-xNJwiIIoZcvhWuZ-M1iAw3Zbipe-Lfwn7zjtMvHtkwAEdJZVsB0laAZO7b3XDyMYk6OSoErLvIeDnozrAfKghG3vgSSdRDt6sjA9sPM87e7PoEmlVJwcdtxHfT1oUoUaNUXU-uiQDvam3u6o_R9l8E3nhNcgX6PkJc"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6">
                <span className="text-secondary font-label-sm text-label-sm">SIGNATURE THALI</span>
              </div>
            </div>

            {/* Featured Image 2 */}
            <div className="md:col-span-5 rounded-xl overflow-hidden group relative h-full min-h-[400px]">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A top-down professional food photography shot of a deluxe veg thali on a clean white tray." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMxxRtqDW-A9PaEyZO29CZK_0-Enl5N_GxtevelZGDwrLKZBtSDYmxTMJ9BVWdzQTU7B6-wDX9l89Xy2O67KfZhRPBK1uLzQIpjenxea_VZ0mQMVyTdcqxQGYLszAfil3vbxTfYtG8qQWz0kPr9Hj9FqPuuJypOGvtaJ2tsSgZQOLSQC2pMft_pDJo5k14g6rSFebd16TN3FhxTjivU8lbaE7ru_sti3niMQIJbkR3iS5oTACxwA4tzMgmUETB8dNFejV2JuWFVBk"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6">
                <span className="text-secondary font-label-sm text-label-sm">DINE-IN COMFORT</span>
              </div>
            </div>

            {/* Info Grid */}
            <div className="md:col-span-7 grid grid-cols-2 gap-4">
              <div className="bg-surface-container-high p-8 rounded-xl flex flex-col items-center justify-center text-center border border-outline-variant/50">
                <span className="text-primary font-display-lg text-display-lg mb-2">12+</span>
                <p className="text-label-sm font-label-sm text-on-surface-variant">YEARS OF PASSION</p>
              </div>
              <div className="bg-surface-container-high p-8 rounded-xl flex flex-col items-center justify-center text-center border border-outline-variant/50">
                <span className="text-secondary font-display-lg text-display-lg mb-2">50+</span>
                <p className="text-label-sm font-label-sm text-on-surface-variant">CRAFTED DISHES</p>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Contact Section */}
        <section className="py-24 bg-surface-container-lowest border-t border-outline-variant">
          <div className="px-margin-desktop max-w-container-max mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-12">
                <div>
                  <h2 className="font-display-lg text-headline-lg text-on-surface mb-4">Find Us</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">Located in the heart of Lucknow, we are easily accessible for your next meal or quick takeaway.</p>
                </div>
                <div className="space-y-8">
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20 transition-all duration-300 group-hover:bg-primary group-hover:text-on-primary">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <h4 className="font-display-lg text-headline-md text-on-surface mb-1">Our Address</h4>
                      <p className="text-on-surface-variant font-body-md leading-relaxed">
                        10/10, Sector 10, Indira Nagar,<br/>
                        near Arvindo Park Road,<br/>
                        Lucknow, Uttar Pradesh
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 border border-secondary/20 transition-all duration-300 group-hover:bg-secondary group-hover:text-on-secondary">
                      <span className="material-symbols-outlined">call</span>
                    </div>
                    <div>
                      <h4 className="font-display-lg text-headline-md text-on-surface mb-1">Call Us</h4>
                      <p className="text-secondary font-label-sm text-headline-md tracking-tight font-bold">09839011062</p>
                      <p className="text-on-surface-variant font-body-md">Reservations &amp; Takeaway Orders</p>
                    </div>
                  </div>
                  <div className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-full bg-tertiary/10 flex items-center justify-center flex-shrink-0 border border-tertiary/20 transition-all duration-300 group-hover:bg-tertiary group-hover:text-on-tertiary">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <div>
                      <h4 className="font-display-lg text-headline-md text-on-surface mb-1">Open Hours</h4>
                      <p className="text-on-surface-variant font-body-md">Mon - Sun: 11:00 AM - 11:00 PM</p>
                    </div>
                  </div>
                </div>
                <div className="pt-8">
                  <a href="https://maps.google.com/?q=10/10,+Sector+10,+Indira+Nagar,+Lucknow" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-on-primary-fixed px-10 py-4 rounded-xl font-bold font-display-lg text-headline-md shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-1 active:translate-y-0 text-center">
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Map Integration */}
              <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-outline-variant">
                <div className="absolute inset-0 bg-surface-container-high flex items-center justify-center">
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDTXKubd2DnK7VjmGgnkenpbnhD0VDOk3sHqxgi7kdwWBKHGywG1lva5TGdHJWZsub50PFboryQHueK-8zckrJsj2IvECn4asN_smJiV67brAMBHPZaKkFqTTgvVzMXajzN-jtAYMvAt_cIvlJAYZzNivWchJElSHOMxq1KPXAel09pAby_WjacvFmDxq9jMItGOOr3NPtc2Jz5JGQQyIdXDgq_zJ0605C2FYmSbvkhUFlCIu9P_tbhRH84FZKyGui5-qPGrHVIk3Q')" }}></div>
                </div>
                {/* Floating Map Label */}
                <div className="absolute bottom-6 right-6 bg-surface-container-high/40 backdrop-blur-[20px] px-4 py-2 rounded-lg flex items-center gap-2 border border-white/10 shadow-lg">
                  <span className="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
                  <span className="font-label-sm text-label-sm text-on-surface">K2 KHAO DABA KE</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop px-margin-desktop py-12 max-w-container-max mx-auto">
          <div className="md:col-span-1">
            <div className="text-headline-md font-display-lg text-primary mb-4 font-bold">K2 KDK</div>
            <p className="text-on-surface-variant text-body-md font-body-md mb-6">Traditional taste meet modern passion in every bite. Your neighborhood's favorite stop for Indo-Chinese &amp; Desi Thalis.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-all" href="#">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>public</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-all" href="#">
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>share</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="text-secondary font-display-lg text-headline-md mb-6">Quick Links</h5>
            <ul className="space-y-4">
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/menu">Menu</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">About Us</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/order">Delivery Policy</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">Contact Us</Link></li>
              <li><Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md font-body-md" href="/about">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h5 className="text-secondary font-display-lg text-headline-md mb-6">Newsletter</h5>
            <p className="text-on-surface-variant text-body-md mb-4">Get secret menu items and weekly deals delivered to your inbox.</p>
            <div className="flex gap-2">
              <input className="bg-surface-container-high border border-outline-variant rounded-lg px-4 py-2 flex-grow focus:outline-none focus:border-secondary transition-colors text-on-surface" placeholder="Email address" type="email"/>
              <button className="bg-secondary text-on-secondary px-6 py-2 rounded-lg font-bold hover:brightness-110 transition-all">Join</button>
            </div>
          </div>
        </div>
        <div className="px-margin-desktop py-6 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto gap-4">
          <p className="text-on-surface-variant text-label-sm font-label-sm opacity-80">© 2024 K2 Khao Daba Ke. All rights reserved. 10/10, Sector 10, Indira Nagar, Lucknow.</p>
          <div className="flex gap-4">
            <span className="text-label-sm font-label-sm text-primary">DINE-IN</span>
            <span className="text-label-sm font-label-sm text-secondary">TAKEAWAY</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
