import React from 'react';
import './EcommerceFlow.css';

export default function EcommerceFlow() {
  return (
    <div className="bg-background text-on-background antialiased selection:bg-primary-fixed">

      <nav className="fixed top-4 inset-x-4 rounded-2xl z-50 bg-stone-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(37,26,1,0.06)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center gap-8">
      <a className="text-2xl font-serif italic text-stone-800 dark:text-stone-100 tracking-tight" href="/">For a Good Time</a>
      <div className="hidden md:flex gap-6">
      <a className="text-stone-900 dark:text-stone-50 border-b-2 border-stone-800/20 pb-1 font-medium transition-colors duration-300" href="#">Collections</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Craftsmanship</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Our Story</a>
      </div>
      </div>
      <div className="flex items-center gap-5">
      <button className="p-2 text-stone-700 dark:text-stone-300 hover:opacity-80 transition-all active:scale-95">
      <span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
      </button>
      <button className="p-2 text-stone-700 dark:text-stone-300 hover:opacity-80 transition-all active:scale-95">
      <span className="material-symbols-outlined" data-icon="person">person</span>
      </button>
      </div>
      </div>
      </nav>
      <main>

      <section className="relative min-h-screen flex items-center pt-24 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-6 z-10">
      <p className="font-label text-sm uppercase tracking-[0.3em] text-secondary mb-6">Established MCMXXIV</p>
      <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] text-on-surface mb-8">Seconds made <br/><span className="italic text-primary">meaningful.</span></h1>
      <p className="font-body text-lg text-on-surface-variant max-w-md mb-10 leading-relaxed">
                              Handcrafted analog timepieces designed to ground you in the present. Escape the digital noise with the soft hum of tradition.
                          </p>
      <div className="flex flex-col sm:flex-row gap-4">
      <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label font-semibold tracking-wide hover:bg-primary-container transition-all duration-300 shadow-lg">
                                  Shop Collections
                              </button>
      <button className="bg-surface-container-high text-secondary px-8 py-4 rounded-lg font-label font-semibold hover:bg-surface-container-highest transition-all duration-300">
                                  The Craft
                              </button>
      </div>
      </div>
      <div className="lg:col-span-6 relative">
      <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-surface-container-low shadow-2xl rotate-2">
      <img alt="Handcrafted retro clock" className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="Close-up of a handcrafted wooden retro analog clock with brass details on a beige textured wall in warm afternoon sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW_DlWJNATGM2ppcu8GW60HbvwVwSyv2V63THRTqOJLX07FY8vycxMKegjEgmbdMzeZzcQxaAcCXMgqLNC0Z8S2TPv3hT60CmDtE3le6wXAfcm9d2Pf4zBOFPNGDzi7ElS72wBDvknfbV7OcvinDCkct6YDY7kz2XPFdk5tP2-8i8nfzne5IVN32yTc6vdwClgbyAWymNQ6M7sHEseC4xOeDUHcXsane6QqPOkiGz9m1Ubu0AZZcWw_kCKneHOIR1I9sxDqRMeFQ"/>
      </div>

      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-fixed rounded-full -z-10 opacity-50 blur-3xl"></div>
      </div>
      </div>
      </section>

      <section className="py-32 px-6 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
      <div className="mb-20">
      <h2 className="font-serif text-5xl text-on-surface mb-4 text-center">The Curator's Choice</h2>
      <div className="h-1 w-24 bg-primary mx-auto opacity-20"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div className="md:col-span-2 group cursor-pointer">
      <div className="bg-surface rounded-[2.5rem] p-8 h-full transition-all duration-500 hover:shadow-[0_40px_80px_rgba(37,26,1,0.08)]">
      <div className="aspect-video rounded-2xl overflow-hidden mb-8 bg-surface-container-highest">
      <img alt="The Pendulum Collection" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Minimalist wooden wall clock with a brass pendulum hanging in a bright modern living room with organic textures" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_s7R6QmKMLvPUfz-ToMZIsSIN7daa1iES5LWelZFqZE8ZEnwjSP6Pz01l5eohjyCgJbicnMwgvSfmdQhOHRtLIsxSboPVbGtuTOMtMV4IgjzCaagk7GK3GktSAk3Z0fw_g5D3FzPC7H_GqkbAbIDLKn2nx7fPHWLEJ0YQ6vhus8x1pbnMcjQ10lt3OfkeHOevYCT2T2DsgFFB7qb7Y2_dqsGklt8dAu6wsvG9Xz_wAxnnQlzWzcEfqKlX0erR0Lu75CA8ZOWyzw"/>
      </div>
      <div className="flex justify-between items-end">
      <div>
      <span className="text-xs font-label uppercase tracking-widest text-primary font-bold">New Arrival</span>
      <h3 className="font-serif text-3xl mt-2">The Solstice Pendulum</h3>
      </div>
      <span className="font-serif text-2xl text-secondary">$340</span>
      </div>
      </div>
      </div>

      <div className="group cursor-pointer">
      <div className="bg-surface rounded-[2.5rem] p-8 h-full transition-all duration-500 hover:shadow-[0_40px_80px_rgba(37,26,1,0.08)]">
      <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-surface-container-highest">
      <img alt="Wrist piece" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Macro photo of internal mechanical gears of a clock showing intricate brass and steel craftsmanship" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVloKH5z_4mgdIyiHql8nQXcgaUVKyye4zxr8H-lQ-Lg9yT0CbCTYUNC8WxUe_ROW1kUCpuJ4LMLmiC_nPnhdMXMzieaRlu8huT1GY4itvO8lMTKqlU4KYv29JH0KChyrtcSWw1rFpstTpajtWbQtoIDsDAm34dwbrOBXj7fk2bl--easkbRObR9qaDcUVgRSzZEsdRAkgbJNghJ5veYL6l3QYG7qkD7DhUIYdMcZ1DDOkB7MAeNxEcEhT1yuw4_ejcdfMqiBmeg"/>
      </div>
      <h3 className="font-serif text-2xl">The Heirloom Desk</h3>
      <p className="text-secondary font-serif text-xl mt-1">$180</p>
      </div>
      </div>

      <div className="group cursor-pointer">
      <div className="bg-surface rounded-[2.5rem] p-8 h-full transition-all duration-500 hover:shadow-[0_40px_80px_rgba(37,26,1,0.08)]">
      <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-surface-container-highest">
      <img alt="Kitchen Clock" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Retro cream colored circular wall clock with a convex glass face on a dark sage green wall" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFTpeIxiixY7GgaAC-Fn4O_mZZ01lECH8EVW4VDPF_tPeb_Z0TJnzsvl35o1zsv4oNDy2NT5lXsaZLMPmS9TjrV0CeyH73zt4Q4PHNivfLJXvABlBlc9xbfLAGOfnWdpEjeDBx4Ca3OYxnq1nM2qCbD-mPMCYv3Q4YzaVsDD7DROwQS5l9QkEuS0ZmACW8ZUBp5BrYR8PmPX_mgbnUNnX1kadrqGdQaWZVRlcVe4YXXwcq88uXhmnKfub3SNM9tUa4xUoDCq5tQA"/>
      </div>
      <h3 className="font-serif text-2xl">Sage Classic Round</h3>
      <p className="text-secondary font-serif text-xl mt-1">$220</p>
      </div>
      </div>

      <div className="md:col-span-2 group cursor-pointer">
      <div className="bg-surface rounded-[2.5rem] p-8 h-full transition-all duration-500 hover:shadow-[0_40px_80px_rgba(37,26,1,0.08)] flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden bg-surface-container-highest">
      <img alt="Workshop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Interior of a dusty traditional clockmaker workshop with wooden benches and vintage tools in golden hour light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrXENGOndzlCNYlccIfhA55Wc6tZV7uAEpYLJii3TuO-B4hyvC6LrgNyN9NBcsPLg39LyXw_3LUUknA-6FtiOEExkJgbM8qdNVkQ4KzcXQd62A6gaop9VYOzW38iFNBNo4yoSYhHHQZafW0coIZGdQeK16LvsZTCZ2GmXZ3xiDYQYDapk7vIRpn01hdDzNkXee-dfzkA_1DL0qUsz_a7qRpkOGytFaDNWNkjJZ3FSv5lLWzDL3KOIlzXhqpqSdfMD_I3Ay705ELQ"/>
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center">
      <span className="text-xs font-label uppercase tracking-widest text-primary font-bold">Workshop Exclusive</span>
      <h3 className="font-serif text-3xl mt-4">Restored 1950s Chrono</h3>
      <p className="font-body text-on-surface-variant mt-4 mb-6">A limited run of original vintage housings retrofitted with silent German movements.</p>
      <button className="self-start text-primary font-bold border-b border-primary pb-1 hover:opacity-70 transition-opacity">Learn More</button>
      </div>
      </div>
      </div>
      </div>
      </div>
      </section>

      <section className="py-40 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
      <div className="relative flex flex-col items-center text-center max-w-3xl mx-auto">
      <span className="font-serif italic text-3xl text-primary mb-6">Our Philosophy</span>
      <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-10">The Art of Slow Time</h2>
      <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-12">
                              In a world that demands your attention in microseconds, we build sanctuaries for the seconds that truly matter. Our clocks don't just tell time—they celebrate its passage with grace, silence, and artisanal soul.
                          </p>
      <div className="flex items-center gap-12 mt-8">
      <div className="flex flex-col items-center">
      <span className="material-symbols-outlined text-4xl text-primary mb-2" data-icon="auto_awesome">auto_awesome</span>
      <span className="font-label text-xs uppercase tracking-widest">Hand Forged</span>
      </div>
      <div className="flex flex-col items-center">
      <span className="material-symbols-outlined text-4xl text-primary mb-2" data-icon="potted_plant">potted_plant</span>
      <span className="font-label text-xs uppercase tracking-widest">Organic Sourcing</span>
      </div>
      <div className="flex flex-col items-center">
      <span className="material-symbols-outlined text-4xl text-primary mb-2" data-icon="history">history</span>
      <span className="font-label text-xs uppercase tracking-widest">Lifetime Repair</span>
      </div>
      </div>
      </div>
      </div>
      </section>

      <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
      <div className="md:col-span-7">
      <div className="relative">
      <div className="aspect-[16/10] bg-surface-container-highest rounded-3xl overflow-hidden shadow-xl">
      <img alt="Modern living room with clock" className="w-full h-full object-cover" data-alt="Spacious airy living room with a large minimalist white wall clock, linen sofa, and large green plants in soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2LeMB8WZx1k9rxz1tM0LVHCBqbgmDoYtSnZceClabF2FANxMrOyC5b1tm5w7CaE9C3ZXVXvMUaVZ9-XpvZfZ-wWtWRrqIIMNMeDLEYUil179wd_boMFTTU5j3-GEJpc-cC7HZrNYN8I7cqVm3LYF_ssyt39TXFHb0veRJVFkF7p0NT2li-XgYD2GFlMKZKSEA6T-KagiG4vNjuj_aCcs_bzq82QJYFHYOq-2zAc3fUjeRW_r_L62XxxvdyleTrVfVFBbDRXvE5A"/>
      </div>
      <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square bg-surface-container-low rounded-3xl p-4 hidden md:block shadow-2xl">
      <img alt="Clock detail" className="w-full h-full object-cover rounded-2xl" data-alt="Detailed macro shot of a brass clock hand pointing to an embossed roman numeral on a white ceramic face" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyc65_lbBY9MlfjRLT_v6nr7-U4E8CshEFlj79Mhu9YoNxnh6dGjyzVk6q6Z_TZYZxXP-O1d39VSUfkofCgWRZZ_GDovJv0m-tCQq67vp2UGcTAskO180PovjlGwdyJ6j011ddSr4TWFf8RjuLOg0urJdQh3PqyMaDRF1R90_9UZ0kJyCAwyTTVRDa-DSlFpitgL9bcsgB30OKQJYd1sdtt8MDOUAzm6z3Hqib9eGz6gTFhuVLstH3zEEwKokge74qnmSxidOw9A"/>
      </div>
      </div>
      </div>
      <div className="md:col-span-5 md:pl-12">
      <h3 className="font-serif text-4xl mb-6">Design that breathes.</h3>
      <p className="font-body text-on-surface-variant mb-8 text-lg">
                              We prioritize negative space and natural textures. Each piece is a quiet invitation to take a breath and notice the light moving across the room.
                          </p>
      <a className="inline-flex items-center gap-3 text-primary font-bold group" href="#">
                              Explore the Gallery
                              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
      </a>
      </div>
      </div>
      </section>
      </main>

      <footer className="bg-stone-100 dark:bg-stone-950 w-full rounded-t-[3rem] mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 max-w-7xl mx-auto">
      <div className="space-y-6">
      <h4 className="text-xl font-serif text-stone-800 dark:text-stone-200">For a Good Time</h4>
      <p className="font-body text-stone-600 dark:text-stone-400 leading-relaxed text-sm tracking-wide">
                          Creating artifacts of presence since 1924. We believe time isn't something to be managed, but something to be experienced.
                      </p>
      </div>
      <div className="flex flex-col gap-4">
      <h5 className="font-serif text-lg text-stone-800 dark:text-stone-200">The Shop</h5>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Privacy</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Terms</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Shipping</a>
      <a className="text-stone-500 dark:text-stone-400 text-sm hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Contact</a>
      </div>
      <div className="space-y-6">
      <h5 className="font-serif text-lg text-stone-800 dark:text-stone-200">Newsletter</h5>
      <p className="text-stone-500 dark:text-stone-400 text-sm">Join our community for slow-living insights.</p>
      <div className="flex">
      <input className="bg-surface-container-highest border-none rounded-l-lg px-4 py-2 w-full text-sm focus:ring-1 focus:ring-primary/40" placeholder="email@address.com" type="email"/>
      <button className="bg-primary text-on-primary px-4 py-2 rounded-r-lg hover:opacity-90 transition-opacity">
      <span className="material-symbols-outlined text-sm" data-icon="send">send</span>
      </button>
      </div>
      </div>
      </div>
      <div className="border-t border-stone-200 dark:border-stone-800/50 max-w-7xl mx-auto py-8 px-12 text-center md:text-left">
      <p className="text-stone-600 dark:text-stone-400 text-xs font-body tracking-wide">
                      © 2024 For a Good Time. Every second is a sanctuary.
                  </p>
      </div>
      </footer>
    </div>
  );
}
