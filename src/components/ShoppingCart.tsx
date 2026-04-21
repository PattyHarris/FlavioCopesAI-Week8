import React from 'react';
import './ShoppingCart.css';

export default function ShoppingCart() {
  return (
    <div className="antialiased">

      <header className="bg-stone-50/80 dark:bg-stone-900/80 backdrop-blur-xl fixed top-4 inset-x-4 rounded-2xl z-50 shadow-[0_20px_40px_rgba(37,26,1,0.06)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center gap-8">
      <a className="text-2xl font-serif italic text-stone-800 dark:text-stone-100" href="#">For a Good Time</a>
      <nav className="hidden md:flex gap-6">
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Collections</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Craftsmanship</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Our Story</a>
      </nav>
      </div>
      <div className="flex items-center gap-4">
      <button className="p-2 text-stone-700 dark:text-stone-300 hover:text-stone-900 transition-all active:scale-95">
      <span className="material-symbols-outlined">shopping_cart</span>
      </button>
      <button className="p-2 text-stone-700 dark:text-stone-300 hover:text-stone-900 transition-all active:scale-95">
      <span className="material-symbols-outlined">person</span>
      </button>
      </div>
      </div>
      </header>
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
      <h1 className="headline-lg text-5xl md:text-6xl font-headline italic mb-4">Complete your journey.</h1>
      <p className="text-secondary font-body tracking-wide">Review your sanctuary essentials and finalize your acquisition.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

      <section className="lg:col-span-5 space-y-12">
      <div className="bg-surface-container-low rounded-[2rem] p-8 space-y-8">
      <div className="flex justify-between items-end border-b border-outline-variant/20 pb-4">
      <h2 className="text-xl font-headline font-semibold">Your Selection</h2>
      <span className="text-sm font-label text-outline uppercase tracking-widest">(2 Items)</span>
      </div>

      <div className="group flex gap-6">
      <div className="w-32 h-44 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-highest">
      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="close-up of a minimalist analog mantle clock with brass accents in warm afternoon sunlight on a stone surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwmEJVm8uqadMDEgLTPTq5-GlubRth6YmrPudWt3ldpIaEm6RNIIruQdrLW8lS_jnvvlCik-8SXBlzBfZ9W051r4cjSLd99NYNlVl3PTgEnB1-f9ptjDH6Tr-ykFKLtc6lCKuvEIVcyeXYYrqEbHASIHt5psrEt2zjawUDvqtQaPiWu4K64rsGOB1S7AbYgB0MQ2OuUfudrpPQYmwf1pdCPmMyqHg4AnnMMbJuSBSvDQaGnV5ARueGXvVKfYY35j1mt3JybMd2kw"/>
      </div>
      <div className="flex flex-col justify-between py-2 flex-grow">
      <div>
      <h3 className="text-lg font-headline font-medium">The Solstice Mantle</h3>
      <p className="text-sm text-outline font-label mt-1">Satin Brass / Obsidian Base</p>
      </div>
      <div className="flex justify-between items-center">
      <div className="flex items-center gap-4 bg-surface-container-highest/50 px-3 py-1 rounded-full">
      <button className="text-primary hover:text-on-surface-variant"><span className="material-symbols-outlined text-sm">remove</span></button>
      <span className="font-label font-bold">1</span>
      <button className="text-primary hover:text-on-surface-variant"><span className="material-symbols-outlined text-sm">add</span></button>
      </div>
      <span className="font-label font-semibold">$1,240.00</span>
      </div>
      </div>
      </div>

      <div className="group flex gap-6">
      <div className="w-32 h-44 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-highest">
      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="modern circular wall clock with wooden hands and soft textured dial on an off-white plaster wall with gentle shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBD_TmLd-TlGxL4kJhCD21hEGHfRLsmWXfvsZ5EERSCWgsN2vL4iNTnjsPIHEtTLu1MguLax1P13btQL9xapIu0AIu4ydlblObjGSSkVOdFP6z_GWeIBa0RrdONeA5dBNIOHGSD-noA55NQGCi3g4QjfQWGrqhCnyGpM00uvSF3nq8HGPJttF8GHBGdvPABgX4Pdiuju6Hu6KVhpkubg9kvcbc0xpm1M6M9h0f_W_6rXcIxatkSlmHdmSW1uUsnM-LrcYC_k8X2lQ"/>
      </div>
      <div className="flex flex-col justify-between py-2 flex-grow">
      <div>
      <h3 className="text-lg font-headline font-medium">Lunar Pendulum</h3>
      <p className="text-sm text-outline font-label mt-1">Brushed Steel / Moonstone Gray</p>
      </div>
      <div className="flex justify-between items-center">
      <div className="flex items-center gap-4 bg-surface-container-highest/50 px-3 py-1 rounded-full">
      <button className="text-primary hover:text-on-surface-variant"><span className="material-symbols-outlined text-sm">remove</span></button>
      <span className="font-label font-bold">1</span>
      <button className="text-primary hover:text-on-surface-variant"><span className="material-symbols-outlined text-sm">add</span></button>
      </div>
      <span className="font-label font-semibold">$890.00</span>
      </div>
      </div>
      </div>

      <div className="pt-8 space-y-4 border-t border-outline-variant/20">
      <div className="flex justify-between text-sm font-label text-outline">
      <span>Subtotal</span>
      <span>$2,130.00</span>
      </div>
      <div className="flex justify-between text-sm font-label text-outline">
      <span>Shipping</span>
      <span>Complimentary</span>
      </div>
      <div className="flex justify-between text-xl font-headline font-bold pt-4 text-on-surface">
      <span>Total</span>
      <span>$2,130.00</span>
      </div>
      </div>
      </div>

      <div className="flex items-center gap-4 px-8 text-secondary italic">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
      <p className="text-sm font-label tracking-wide">Each piece is meticulously inspected and timed for 48 hours before departure.</p>
      </div>
      </section>

      <section className="lg:col-span-7">
      <div className="bg-surface-container-highest rounded-[3rem] p-10 md:p-16">
      <form className="space-y-12">

      <div className="space-y-8">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary">local_shipping</span>
      <h2 className="text-2xl font-headline italic">Delivery Destination</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Email Address</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="elara@sanctuary.com" type="email"/>
      </div>
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Contact Number</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="+1 (555) 000 0000" type="tel"/>
      </div>
      <div className="md:col-span-2 space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Full Name</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="Elara Vance" type="text"/>
      </div>
      <div className="md:col-span-2 space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Shipping Address</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="Street Address, Suite or Apartment" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">City</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="Kyoto" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Postal Code</label>
      <input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="604-0001" type="text"/>
      </div>
      </div>
      </div>

      <div className="space-y-8">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary">payments</span>
      <h2 className="text-2xl font-headline italic">Secure Payment</h2>
      </div>
      <div className="bg-surface-container-lowest p-6 rounded-2xl space-y-6">
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Card Detail</label>
      <div className="relative">
      <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="0000 0000 0000 0000" type="text"/>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
      <span className="material-symbols-outlined text-outline/40">credit_card</span>
      </div>
      </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">Expiry</label>
      <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="MM/YY" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="block text-xs font-label uppercase tracking-widest text-outline ml-1">CVV</label>
      <input className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-primary/40 font-body placeholder:text-outline-variant/60" placeholder="•••" type="text"/>
      </div>
      </div>
      </div>
      </div>

      <div className="pt-6">
      <button className="w-full bg-primary text-on-primary py-6 rounded-full font-label font-bold tracking-widest text-lg hover:bg-primary-container transition-all duration-300 shadow-[0_10px_20px_rgba(89,97,74,0.2)] active:scale-95">
                      CONFIRM ACQUISITION — $2,130.00
                    </button>
      <p className="text-center text-xs text-outline mt-6 font-label uppercase tracking-wider">Payments are encrypted and processed by secure sanctuary protocols.</p>
      </div>
      </form>
      </div>
      </section>
      </div>
      </main>

      <footer className="bg-stone-100 dark:bg-stone-950 w-full rounded-t-[3rem] mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 max-w-7xl mx-auto">
      <div className="space-y-6">
      <a className="text-xl font-serif text-stone-800 dark:text-stone-200" href="#">For a Good Time</a>
      <p className="text-stone-600 dark:text-stone-400 text-sm font-body tracking-wide leading-relaxed">Honoring the rhythm of existence through analog precision and timeless craft.</p>
      </div>
      <div className="flex flex-col gap-4">
      <h4 className="text-xs font-label uppercase tracking-widest text-stone-400">Navigation</h4>
      <div className="flex flex-col gap-2">
      <a className="text-stone-500 hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Privacy</a>
      <a className="text-stone-500 hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Terms</a>
      <a className="text-stone-500 hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Shipping</a>
      <a className="text-stone-500 hover:underline decoration-stone-300 underline-offset-4 transition-all duration-300" href="#">Contact</a>
      </div>
      </div>
      <div className="flex flex-col gap-4">
      <h4 className="text-xs font-label uppercase tracking-widest text-stone-400">Join Us</h4>
      <div className="relative">
      <input className="w-full bg-stone-200/50 border-none rounded-full px-6 py-3 font-body text-sm focus:ring-1 focus:ring-stone-400" placeholder="Email Newsletter" type="email"/>
      <button className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-800"><span className="material-symbols-outlined">arrow_forward</span></button>
      </div>
      <p className="text-[10px] text-stone-400 uppercase tracking-tighter mt-12">© 2024 For a Good Time. Every second is a sanctuary.</p>
      </div>
      </div>
      </footer>
    </div>
  );
}
