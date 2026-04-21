import React from 'react';
import './ProductDetail.css';

export default function ProductDetail() {
  return (
    <div className="bg-background text-on-background antialiased">

      <header className="bg-stone-50/80 dark:bg-stone-900/80 backdrop-blur-xl fixed top-4 inset-x-4 rounded-2xl z-50 shadow-[0_20px_40px_rgba(37,26,1,0.06)]">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
      <div className="text-2xl font-serif italic text-stone-800 dark:text-stone-100">For a Good Time</div>
      <div className="hidden md:flex items-center space-x-8">
      <a className="text-stone-900 dark:text-stone-50 border-b-2 border-stone-800/20 pb-1 font-medium transition-colors duration-300" href="#">Collections</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Craftsmanship</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Our Story</a>
      </div>
      <div className="flex items-center space-x-6">
      <button className="material-symbols-outlined text-stone-700 dark:text-stone-300 hover:text-stone-900 transition-all active:opacity-80 active:scale-95">shopping_cart</button>
      <button className="material-symbols-outlined text-stone-700 dark:text-stone-300 hover:text-stone-900 transition-all active:opacity-80 active:scale-95">person</button>
      </div>
      </nav>
      </header>
      <main className="pt-32 pb-20">

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

      <div className="lg:col-span-7 space-y-8">
      <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-surface-container-low">
      <img alt="The Solstice Mantle" className="w-full h-full object-cover" data-alt="Close-up of a high-end analog mantle clock with a brushed gold face and dark walnut wooden frame in warm natural sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-tFS36ILsp9MQD59U5PEjNSt3982OLuHvpMnc3TLNGOYEJerJBAD5g0xOlusNOH2IMdbP0C0oOTKoIO1nJN7LzLxa-QllTapqsiMc_Hl_VL483oF_r8NwNQsiGR0EOidHv4flzJnrkpbw3rbIzQihF5t2J-BBh09o7RBigDG--TKIYsTxATRnNCjMEb-VsxKw9OnQ9eP_KQByNVhnC85chAoK_o97GLJx8Z5_XvrBm4L9gK8uT5vSPgg0M7d5nWBKbiUvttY6bw"/>
      </div>
      <div className="grid grid-cols-2 gap-8">
      <div className="aspect-square rounded-[2rem] overflow-hidden bg-surface-container-low translate-y-8">
      <img alt="Craftsmanship detail" className="w-full h-full object-cover" data-alt="Detailed macro shot of the precision brass gears and silent movement mechanism of an analog clock with soft bokeh" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO58Fqmo0mK0LFjtBMTjnvV5qFnDY0GyOnC9FT8beqRNFMssbkyd-XF0mhZzGAFD0rUIuoYlrnzMUrlk2Q65OIjOB_NewgAeySVReufRET2c72WnSF_FWxXHNzt8xIpKwgr-gMGeUR5JYkNL_IX2Hyvbp2BBjRoVegaNj_KPCSOs8tClANxICdD_sZEA4I29kYpCkMdBrZ5K49Vtm_b3vGd_2VOhiHyWxl_Pn9hWWSf7W7mX-Q9pnlVTD44s1a_vDiQGw5GtLjqg"/>
      </div>
      <div className="aspect-square rounded-[2rem] overflow-hidden bg-surface-container-low">
      <img alt="Contextual shot" className="w-full h-full object-cover" data-alt="An elegant analog clock resting on a minimalist fireplace mantle surrounded by ceramic vases and soft linen textures" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATZgNO4uoO_iBwMxk6Tw49qqjejbNtN5llElEwAn2B5EUMQB6r0SdrBIY1QfiJ-hjVn6DXwuEeGr64rmnWRMEQocpqE3VaSYYsebhg5T6pChryv0XeXHC1836o5Se2zG4-fP09ZPBGGak-cylQ-D1Vl62gbU-03V6yIZ6TKY_19HSsbWLl4p0_XieloUT5EAYFrRd4MiS25a5RNZZ37gFPynBaCk37nJvifOGHoCkw6xuSvA2ZrkgEDZAjsu3nxOf-5WTZOodXqw"/>
      </div>
      </div>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-10">
      <div>
      <span className="font-label text-sm tracking-widest uppercase text-secondary mb-4 block">Limited Edition Series</span>
      <h1 className="font-headline text-5xl md:text-6xl text-on-surface leading-tight mb-6">The Solstice Mantle</h1>
      <p className="font-headline text-3xl text-primary">$420.00</p>
      </div>
      <div className="space-y-6">
      <div className="prose prose-stone">
      <p className="text-lg leading-relaxed text-on-surface-variant font-body">
                                  A masterpiece of temporal design. The Solstice Mantle features a hand-turned walnut casing and a precision-sweeping second hand that moves in absolute silence. It is not just a timekeeper; it is a meditation in motion.
                              </p>
      </div>
      <ul className="space-y-4">
      <li className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
      <span className="font-body text-on-surface-variant">Silent "No-Tick" Japanese Movement</span>
      </li>
      <li className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
      <span className="font-body text-on-surface-variant">Sustainably Sourced American Walnut</span>
      </li>
      <li className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
      <span className="font-body text-on-surface-variant">PVD Brushed Brass Hardware</span>
      </li>
      </ul>
      </div>
      <div className="pt-6 space-y-4">
      <button className="w-full bg-primary text-on-primary py-5 rounded-full font-label text-lg font-semibold shadow-[0_20px_40px_rgba(37,26,1,0.06)] hover:bg-primary-container transition-all duration-300 active:scale-[0.98]">
                              Add to Cart
                          </button>
      <p className="text-center text-xs text-outline font-body tracking-wide">Complimentary White Glove Shipping Included</p>
      </div>
      <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/15">
      <div className="flex items-center gap-4 mb-4">
      <div className="flex">
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <span className="font-label text-sm font-bold">4.9 / 5.0</span>
      </div>
      <p className="italic font-headline text-lg text-on-surface">"The movement is truly invisible to the ear. It sits on my desk like a piece of sculpture that happens to tell the time."</p>
      <p className="mt-4 font-label text-sm text-secondary">— Julian V., Architect</p>
      </div>
      </div>
      </section>

      <section className="mt-40 bg-surface-container-low py-32 rounded-[4rem]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
      <div className="md:w-1/2">
      <h2 className="font-headline text-4xl md:text-5xl mb-8 leading-tight">The Art of Silent Movement</h2>
      <p className="font-body text-lg text-on-surface-variant leading-relaxed mb-8">
                              Most clocks fight for your attention with a rhythmic tick. The Solstice Mantle respects your sanctuary. Our custom-engineered electromagnetic drive ensures the copper-balanced hands glide across the dial with zero friction.
                          </p>
      <div className="grid grid-cols-2 gap-10">
      <div>
      <h4 className="font-headline text-2xl mb-2">Zero Friction</h4>
      <p className="font-body text-sm text-on-surface-variant">Magnetic levitation within the gear housing reduces wear to near zero.</p>
      </div>
      <div>
      <h4 className="font-headline text-2xl mb-2">Hand Polished</h4>
      <p className="font-body text-sm text-on-surface-variant">Each case is hand-sanded with 1200-grit paper and finished with natural oils.</p>
      </div>
      </div>
      </div>
      <div className="md:w-1/2 relative">
      <div className="absolute -inset-4 border border-outline-variant/20 rounded-[3rem]"></div>
      <img alt="Craftsman at work" className="rounded-[2.5rem] shadow-2xl relative z-10" data-alt="A master horologist's hands using delicate tools to assemble a high-end clock movement in a warm, wood-filled workshop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGTk1zKRQIo2tx9sAF8Gn_lp5OrLBnVHSWoBiXbRpI0lNYxOjtp8797t_nenv4RCJpS_W3TOhRGeQ-7M-THDqQxTQsoPRaE2CVflHkCVPUe_Shk5RrFQ4Uy9Z7pf9bH8oLo0JAbVgpqAtkkzOniMZZ7hERTwzjWhlRJTFI_I5QD182pSm52AP19Ea6_fg9pDS07hvQl0wkCNDS1c9bGxddP4UzlMSZxV-5eWCUeWQv_E7tPanuMq5vk29Wm9DSvhlSrCtiuEZ0yw"/>
      </div>
      </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-40">
      <h2 className="font-headline text-4xl mb-16 text-center">Voices of the Sanctuary</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div className="bg-surface-container-highest p-10 rounded-[2.5rem]">
      <div className="flex mb-6">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <p className="font-body text-on-surface mb-8 italic">"Finding an analog clock that doesn't tick-tock loudly is surprisingly difficult. This is worth every penny for the peace it brings to my studio."</p>
      <div className="font-label text-xs tracking-widest uppercase opacity-60">Elena G. • Verified Collector</div>
      </div>

      <div className="bg-surface-container p-10 rounded-[2.5rem] md:-translate-y-6">
      <div className="flex mb-6">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <p className="font-body text-on-surface mb-8 italic">"The wood grain is spectacular. It's much heavier and more substantial than it looks online. A true legacy piece."</p>
      <div className="font-label text-xs tracking-widest uppercase opacity-60">Marcus Thorne • Interior Designer</div>
      </div>

      <div className="bg-surface-container-highest p-10 rounded-[2.5rem]">
      <div className="flex mb-6">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      <p className="font-body text-on-surface mb-8 italic">"Elegant, understated, and perfectly precise. The sage and walnut combination is timeless."</p>
      <div className="font-label text-xs tracking-widest uppercase opacity-60">Sarah L. • Homeowner</div>
      </div>
      </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-40">
      <div className="flex justify-between items-end mb-12">
      <h2 className="font-headline text-4xl">Companions in Time</h2>
      <a className="font-label text-sm border-b border-primary pb-1 text-primary hover:opacity-70 transition-all" href="#">View All Collections</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

      <div className="group">
      <div className="aspect-[3/4] bg-surface-container-low rounded-[2rem] overflow-hidden mb-6 relative">
      <img alt="The Equinox Wall" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Modern circular wall clock with a minimalist face and thin gold hands against a soft beige textured wall" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-Jgj3YU8E_7QUSOnzsziI1gUHqgE8LQduy0jTgTqGM8Cgnl1Z8s3qoRUuKKIWoPOYpcKZnl3aGTsQMZaNhP_88M53H63HMVA6AkSq0EMZ_puSVFjoGABhNT8JvdkgkYtbp14KjRBHP3esqOtvRS532pCvM_kEYCHf7t1cVXzVJOk53eNEFTL-jtd16JWPec4tCGkNDkNN893Rjrh9L1hJPSnKP4QqYMcX7uTccS9ImC2L7t1P9oFGR8Z7dX3drR5oRTV8RUuZfw"/>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all"></div>
      </div>
      <h3 className="font-headline text-2xl mb-1">The Equinox Wall</h3>
      <p className="font-body text-secondary">$380.00</p>
      </div>

      <div className="group">
      <div className="aspect-[3/4] bg-surface-container-low rounded-[2rem] overflow-hidden mb-6 relative">
      <img alt="The Lunar Desktop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Small desktop analog clock with a spherical design, black matte finish, and glowing indices in a dark modern setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9Yb83bLAl9BfB8kG2grDw2XW1jCfSsCCxPOxTtVIB4wfnOjisj-a-OdpjTfZXr9T7EeQqGL76cmt0J8pEjrkpnN06edeL7jM7AD7XnwzkB3HXwQbPH6Vuy1JPPtCB30aS_9uRT6S3HPCSZvFsSLBVV1x6_P5diYUklUbVT4pBNN-PzW5i2mDX6RiFUrQyvPAUawSDhPssLgVBRJkbdrdwQjRxbcM71D3q6bFnDWMFa3bz9xe2US8VGNoMGXYRXDzgpddSr0YOGg"/>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all"></div>
      </div>
      <h3 className="font-headline text-2xl mb-1">The Lunar Desktop</h3>
      <p className="font-body text-secondary">$195.00</p>
      </div>

      <div className="group">
      <div className="aspect-[3/4] bg-surface-container-low rounded-[2rem] overflow-hidden mb-6 relative">
      <img alt="The Obsidian Pillar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Tall monolithic floor clock made of dark obsidian stone and brushed silver accents in a high-ceiling gallery space" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAzeeR6rN4lG0jsIj3Y2csj5XiEJWYuzCqoBjt2PEpcCpdx-eUniwknofGTQy7G84aUuSA2V0VVXQhu7unUdp6-zRyYPsFxodv6jS-dnp_g3LPGf8hFlDxTQ3S6MXLhpaBhqCq8SmVqEaIx_xrBt87Goy4YoOWa9RD6B7s4jqoo7pUwXUGcz-xrZit6WBeROt_kUVxbXCvEQTkbU-tKxbgEzUdVXyghxdy_dMdH4mfIeUpYZeD3Ny9QeB9gDNeSZ2008yaORjVRg"/>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all"></div>
      </div>
      <h3 className="font-headline text-2xl mb-1">The Obsidian Pillar</h3>
      <p className="font-body text-secondary">$1,200.00</p>
      </div>
      </div>
      </section>
      </main>

      <footer className="bg-stone-100 dark:bg-stone-950 w-full rounded-t-[3rem] mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 max-w-7xl mx-auto">
      <div>
      <div className="text-xl font-serif text-stone-800 dark:text-stone-200 mb-6">For a Good Time</div>
      <p className="text-stone-600 dark:text-stone-400 font-body text-sm leading-relaxed max-w-xs">
                          Curators of silence and precision. We believe time should be measured by moments of peace, not just minutes passed.
                      </p>
      </div>
      <div className="grid grid-cols-2 gap-8">
      <div className="flex flex-col space-y-4">
      <span className="font-label text-xs font-bold tracking-widest text-stone-900 dark:text-stone-100 uppercase">Shop</span>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Clocks</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Furniture</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Accessories</a>
      </div>
      <div className="flex flex-col space-y-4">
      <span className="font-label text-xs font-bold tracking-widest text-stone-900 dark:text-stone-100 uppercase">Service</span>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Shipping</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Returns</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all" href="#">Contact</a>
      </div>
      </div>
      <div className="flex flex-col space-y-6">
      <span className="font-label text-xs font-bold tracking-widest text-stone-900 dark:text-stone-100 uppercase">Sanctuary News</span>
      <div className="flex">
      <input className="bg-surface-container-highest border-none rounded-l-xl px-4 py-3 w-full focus:ring-1 focus:ring-primary text-sm font-body" placeholder="Email Address" type="email"/>
      <button className="bg-stone-800 text-stone-50 px-6 py-3 rounded-r-xl material-symbols-outlined">arrow_forward</button>
      </div>
      <div className="text-stone-500 dark:text-stone-400 text-sm font-body">
                          © 2024 For a Good Time. Every second is a sanctuary.
                      </div>
      </div>
      </div>
      </footer>
    </div>
  );
}
