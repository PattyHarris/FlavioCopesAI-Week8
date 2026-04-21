import React from 'react';
import './ProductCatalog.css';

export default function ProductCatalog() {
  return (
    <div className="bg-background selection:bg-primary-fixed">

      <nav className="fixed top-4 inset-x-4 rounded-2xl z-50 bg-stone-50/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(37,26,1,0.06)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center gap-8">
      <a className="text-2xl font-serif italic text-stone-800 dark:text-stone-100" href="#">For a Good Time</a>
      <div className="hidden md:flex gap-6 items-center">
      <a className="text-stone-900 dark:text-stone-50 border-b-2 border-stone-800/20 pb-1 hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Collections</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Craftsmanship</a>
      <a className="text-stone-500 dark:text-stone-400 font-medium hover:text-stone-800 dark:hover:text-stone-200 transition-colors duration-300" href="#">Our Story</a>
      </div>
      </div>
      <div className="flex items-center gap-4 text-stone-700 dark:text-stone-300">
      <button className="p-2 hover:bg-surface-container-low rounded-full transition-all active:scale-95">
      <span className="material-symbols-outlined">shopping_cart</span>
      </button>
      <button className="p-2 hover:bg-surface-container-low rounded-full transition-all active:scale-95">
      <span className="material-symbols-outlined">person</span>
      </button>
      </div>
      </div>
      </nav>
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">

      <header className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div className="max-w-2xl">
      <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 leading-tight">The Art of <br/><span className="italic">Patient Observation</span></h1>
      <p className="text-lg text-secondary leading-relaxed font-body">Our curated collection of retro analog timepieces. Crafted for those who appreciate the tactile rhythm of seconds passing in a quiet room.</p>
      </div>
      <div className="flex flex-wrap gap-3"><div className="relative flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-transparent focus-within:border-primary/20 transition-all w-full md:w-64">
      <span className="material-symbols-outlined text-stone-400 text-lg mr-2">search</span>
      <input className="bg-transparent border-none p-0 text-sm focus:ring-0 placeholder-stone-400 w-full font-body" placeholder="Search..." type="text"/>
      </div>
      <div className="flex items-center gap-2 bg-surface-container-highest px-4 py-2 rounded-full text-sm font-medium">
      <span className="material-symbols-outlined text-sm">sort</span>
      <span>Sort by: Newest</span>
      </div>
      <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container-high cursor-pointer transition-colors">
      <span>In Stock Only</span>
      </div>
      </div>
      </header>
      <div className="flex flex-col md:flex-row gap-12">

      <aside className="w-full md:w-48 shrink-0">
      <div className="sticky top-32 space-y-10">
      <div>
      <h3 className="font-serif text-xl mb-6 italic">Collections</h3>
      <ul className="space-y-4 font-body text-sm tracking-wide">
      <li><a className="text-on-surface font-bold" href="#">All Objects</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Mantle Pieces</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Wall Anchors</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Minimalist Series</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Mid-Century Modern</a></li>
      </ul>
      </div>
      <div>
      <h3 className="font-serif text-xl mb-6 italic">Material</h3>
      <ul className="space-y-4 font-body text-sm tracking-wide">
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Polished Walnut</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Brushed Brass</a></li>
      <li><a className="text-secondary hover:text-on-surface transition-colors" href="#">Enameled Steel</a></li>
      </ul>
      </div>
      </div>
      </aside>

      <section className="flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-20">

      <article className="group">
      <div className="aspect-[4/5] bg-surface-container-low rounded-3xl overflow-hidden mb-6 relative">
      <img alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="close-up of a vintage walnut mantle clock with brass dials on a cream marble pedestal with warm soft sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp6P_ahV7AAzLTKMZPw9fc4Uns5F8FetPNgmt00HVjcWBCyNfFmpiU2DA_WMOJTz1GR0ZP8tdjumAmZ0Wn7oWOdPj550ea2gbdVh6E5repE4ZRo8oYvhDw8f7j46gCpcjjLokIEH4paL6A60irefE1A9B5uCgk0hR5l8LD6_2x1Oi7dxFLPij4_GTzqUp1wyOm2ep2q7JnnGSkIKgJpgjIOa7zG7kqcojSna0SrZQTxKwmQeGhfATZzGi60KkxYV3qvmzJlpFTPQ"/>
      <div className="absolute top-6 right-6">
      <span className="bg-surface/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase text-primary">Limited</span>
      </div>
      </div>
      <div className="flex justify-between items-start px-2">
      <div>
      <h2 className="text-2xl font-serif mb-1">The Morning Commute</h2>
      <p className="text-sm text-secondary font-body">Mantle Collection • Walnut &amp; Brass</p>
      </div>
      <span className="text-xl font-serif italic">$420</span>
      </div>
      </article>

      <article className="group lg:mt-24">
      <div className="aspect-[4/5] bg-surface-container-low rounded-3xl overflow-hidden mb-6 relative">
      <img alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="minimalist white wall clock with thin black hands hanging on a textured beige plaster wall in a bright studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiRczLn3GMTzlXDTjmKNTK-OIrXwE3Nj6P5XciBvXVUIdXLqIYS7EHApdor_fcjYWv8TY8OmHfkio14Do7v88KLomzDd3iogoi_i_81j5MN30-8Gfugra2dGoPrXLXjFtwoE5NTBE29JKx21R5uTwv_oV6-Gy-pe3FbR79pbgeMhtXjzyJYM2J35l5cAOzxy7iiHG6uECKQ3_WQch2RMk8qxUut7M7ldoTDJ3oCIDLhpUD5VxCHXRl1YNByHi3KsmWopHy1tV6IQ"/>
      <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="bg-primary text-on-primary px-6 py-2 rounded-full text-sm font-bold shadow-xl">Quick View</button>
      </div>
      </div>
      <div className="flex justify-between items-start px-2">
      <div>
      <h2 className="text-2xl font-serif mb-1">Standard No. 4</h2>
      <p className="text-sm text-secondary font-body">Minimalist Series • Powder-Coated Steel</p>
      </div>
      <span className="text-xl font-serif italic">$185</span>
      </div>
      </article>

      <article className="group">
      <div className="aspect-[4/5] bg-surface-container-low rounded-3xl overflow-hidden mb-6">
      <img alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="mid-century modern flip clock with black cards and white numbers on a vintage teak desk with a small plant shadow" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvCWGp29QhRApmaJXYxD0dl4g9-MKZw4rP2z6qE4WKy5Ye1kGp0wJ4qxilJrwCDVjAd2CuG0LIup8C-dJWU-PZvtsQqFIlTx_SDb0zyzEeyu6n4gb3Q40ASquINscEQddN7RJccOf2nnPP_jyVf6v6Mwjpmy-qehRI3EtonxCgU7Fpk6bO9RiovG2ZbmTN0ZoR1U-GuhCpC_A9aNafWUCrSkS2gNYf8NGGbBePAvKauvVJ8OFYrAFFJouta5YhXZDHpQvmu3Zvpw"/>
      </div>
      <div className="flex justify-between items-start px-2">
      <div>
      <h2 className="text-2xl font-serif mb-1">The Solstice Flip</h2>
      <p className="text-sm text-secondary font-body">Mid-Century • Mechanical</p>
      </div>
      <span className="text-xl font-serif italic">$310</span>
      </div>
      </article>

      <article className="group lg:-mt-24">
      <div className="aspect-[4/5] bg-surface-container-low rounded-3xl overflow-hidden mb-6">
      <img alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="elegant oversized brass wall clock with Roman numerals casting long shadows on a warm terracotta wall in evening light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7HZPKWnxlHLW4wGimTc3O5g0RVRUn7KKRQfS1G1v_I9RlCM8CunrhPMwBjuKcAzgRBaH-P0Xxt2MzKen6TmVWR7FQ9oZnfKWEvvv9niAoQgAV5ST8lVk3cI_D5gD_u6LmE3qiQu2xIHze36RNmNwcd9mTasjgM0Z1AbxXhsfIT7V3xvdOYgFsyORq_sQVdbRel30yJodgjhsc0coNJet05bY8LH2CO4M9Gu1z_uE2uD9VoF6Pyg51qRNJksflmh00PDe6lcgCrA"/>
      </div>
      <div className="flex justify-between items-start px-2">
      <div>
      <h2 className="text-2xl font-serif mb-1">The Grand Observance</h2>
      <p className="text-sm text-secondary font-body">Wall Anchors • Aged Brass</p>
      </div>
      <span className="text-xl font-serif italic">$590</span>
      </div>
      </article>
      </div>

      <div className="mt-24 text-center">
      <button className="group inline-flex flex-col items-center gap-4">
      <span className="w-16 h-16 rounded-full border border-outline-variant flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
      <span className="material-symbols-outlined group-hover:text-on-primary">expand_more</span>
      </span>
      <span className="font-serif italic text-lg">Load More Treasures</span>
      </button>
      </div>
      </section>
      </div>
      </main>

      <footer className="w-full rounded-t-[3rem] mt-20 bg-stone-100 dark:bg-stone-950">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 max-w-7xl mx-auto">
      <div className="space-y-6">
      <span className="text-xl font-serif text-stone-800 dark:text-stone-200">For a Good Time</span>
      <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400 font-body max-w-xs">
                          Curating objects that define the space between yesterday and tomorrow. Crafted in small batches, cherished for lifetimes.
                      </p>
      </div>
      <div className="grid grid-cols-2 gap-8">
      <div className="space-y-4">
      <h4 className="font-serif text-lg">Navigation</h4>
      <nav className="flex flex-col gap-2">
      <a className="text-stone-500 dark:text-stone-400 hover:underline decoration-stone-300 underline-offset-4 text-sm tracking-wide" href="#">Privacy</a>
      <a className="text-stone-500 dark:text-stone-400 hover:underline decoration-stone-300 underline-offset-4 text-sm tracking-wide" href="#">Terms</a>
      </nav>
      </div>
      <div className="space-y-4">
      <h4 className="font-serif text-lg">Inquiries</h4>
      <nav className="flex flex-col gap-2">
      <a className="text-stone-500 dark:text-stone-400 hover:underline decoration-stone-300 underline-offset-4 text-sm tracking-wide" href="#">Shipping</a>
      <a className="text-stone-500 dark:text-stone-400 hover:underline decoration-stone-300 underline-offset-4 text-sm tracking-wide" href="#">Contact</a>
      </nav>
      </div>
      </div>
      <div className="space-y-6 md:text-right">
      <h4 className="font-serif text-lg italic">Join the Circle</h4>
      <div className="relative">
      <input className="w-full bg-surface-container-highest border-none rounded-full px-6 py-3 text-sm focus:ring-1 focus:ring-primary/40 outline-none" placeholder="Your email address" type="email"/>
      <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-full">
      <span className="material-symbols-outlined text-sm">arrow_forward</span>
      </button>
      </div>
      <p className="text-[12px] uppercase tracking-widest text-stone-500 pt-8 font-body">
                          © 2024 For a Good Time. Every second is a sanctuary.
                      </p>
      </div>
      </div>
      </footer>

    </div>
  );
}
