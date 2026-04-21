import React from 'react';
import './MyOrders.css';

export default function MyOrders() {
  return (
    <div className="bg-background min-h-screen flex flex-col">

      <nav className="fixed top-6 inset-x-6 z-50 h-16 bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur-xl rounded-2xl shadow-[0_20px_40px_rgba(37,26,1,0.06)] flex justify-between items-center px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-8">
      <span className="text-2xl font-serif italic text-stone-900 dark:text-stone-50">For a Good Time</span>
      <div className="hidden md:flex items-center gap-6">
      <a className="text-stone-500 dark:text-stone-400 hover:text-stone-900 font-serif italic tracking-tight transition-all duration-300" href="#">Collections</a>
      <a className="text-stone-500 dark:text-stone-400 hover:text-stone-900 font-serif italic tracking-tight transition-all duration-300" href="#">Archives</a>
      <a className="text-olive-900 dark:text-stone-50 border-b-2 border-olive-800 pb-1 font-serif italic tracking-tight" href="#">Orders</a>
      <a className="text-stone-500 dark:text-stone-400 hover:text-stone-900 font-serif italic tracking-tight transition-all duration-300" href="#">Admin</a>
      </div>
      </div>
      <div className="flex items-center gap-4">
      <button className="material-symbols-outlined p-2 text-olive-800 dark:text-olive-200 hover:bg-stone-100/50 dark:hover:bg-stone-800/50 transition-all rounded-full scale-95 active:scale-90" data-icon="shopping_bag">shopping_bag</button>
      <button className="material-symbols-outlined p-2 text-olive-800 dark:text-olive-200 hover:bg-stone-100/50 dark:hover:bg-stone-800/50 transition-all rounded-full scale-95 active:scale-90" data-icon="account_circle">account_circle</button>
      </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto w-full flex-grow">

      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="max-w-2xl">
      <h1 className="serif text-5xl md:text-7xl font-light text-on-surface tracking-tight mb-4">Order Archive</h1>
      <p className="text-on-surface-variant text-lg max-w-md font-body leading-relaxed">
                          A curated history of your acquisitions. Each piece tells a story of time well-spent and heritage preserved.
                      </p>
      </div>
      <div className="flex flex-col items-start md:items-end gap-2">
      <span className="font-label text-xs uppercase tracking-widest text-secondary opacity-70">Member Since</span>
      <span className="serif italic text-2xl text-on-surface">Autumn, 2022</span>
      </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

      <section className="md:col-span-8 group cursor-pointer">
      <div className="bg-surface-container-low rounded-[2rem] p-8 md:p-12 transition-all duration-500 hover:bg-surface-container-high border-none relative overflow-hidden flex flex-col md:flex-row gap-12">
      <div className="flex-1 space-y-8 z-10">
      <div className="flex items-center gap-3">
      <span className="bg-primary-container/20 text-on-primary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Shipped</span>
      <span className="text-on-surface-variant font-label text-sm">Order #8829-XT</span>
      </div>
      <div>
      <h2 className="serif text-4xl mb-2 text-on-surface">The Hearthside Mantle</h2>
      <p className="text-on-surface-variant font-body">Acquired on November 14, 2023</p>
      </div>
      <div className="flex items-baseline gap-2">
      <span className="text-on-surface text-3xl font-serif">$2,450.00</span>
      </div>
      <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-label text-sm tracking-widest hover:bg-primary-container transition-all duration-300">VIEW DETAILS</button>
      </div>
      <div className="w-full md:w-64 h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700">
      <img alt="Luxury Analog Clock" className="w-full h-full object-cover" data-alt="Close-up of a handcrafted wooden mantle clock with brass detailing, warm ambient side lighting, soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7FtclSsohPyRGDOXYNp0OaJk_hOsDWzjT_myGh3Kyu-EAMV_S40xESszf8g398Jo0SKNyLHF7FeR0mNHqwhxL2E9Qqo3ipwioqobzX8AA8RfJfeZBNKZYCyIYURGaa7uQt1O1IN8nWYZSY492NPOQw-rkpZmsVCRIvZM_E607iHCmAz-iLrrP1VgwdcOOHgGTUUowqvRchU-2L93noP0Xj4_rRFN3XvFD5ltkv0A7RVoIf-LMDkIESfVy8HK0YilUReHZ7gRNEg"/>
      </div>
      </div>
      </section>

      <section className="md:col-span-4 grid grid-rows-2 gap-8">
      <div className="bg-surface-container-highest rounded-[2rem] p-8 flex flex-col justify-center items-center text-center">
      <span className="material-symbols-outlined text-4xl text-primary mb-4" data-icon="inventory_2">inventory_2</span>
      <h3 className="font-label text-xs uppercase tracking-widest text-secondary mb-2">Total Acquisitions</h3>
      <span className="serif text-5xl text-on-surface">12</span>
      </div>
      <div className="bg-secondary-container rounded-[2rem] p-8 flex flex-col justify-center items-center text-center">
      <span className="material-symbols-outlined text-4xl text-on-secondary-container mb-4" data-icon="auto_awesome">auto_awesome</span>
      <h3 className="font-label text-xs uppercase tracking-widest text-on-secondary-container mb-2">Heritage Points</h3>
      <span className="serif text-5xl text-on-secondary-container">4,820</span>
      </div>
      </section>

      <section className="md:col-span-12 mt-8 space-y-4">
      <h3 className="serif text-2xl mb-8 px-4">Past Acquisitions</h3>

      <div className="group bg-surface-container rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-surface-container-high transition-colors duration-300 cursor-pointer">
      <div className="flex items-center gap-6 w-full md:w-auto">
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-lowest flex-shrink-0">
      <img alt="Watch product" className="w-full h-full object-cover" data-alt="Macro photo of a minimalist watch face with leather strap, soft morning light, focus on polished steel" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0AiwSZgBGVmDZu7EcylPSd8DrRKvHQmcLmTHYAerjS6Lt8d6RALBJOz-dJQzNKjxuLIoNOyglwiYyI70PXKkR51CHdF6eu21XKW0aLNF0EtLB0ostrNXHOfX_BnjjSzBsVWt9ZZBGGO5WHB9rNZxlzIZkDgA5wU0uhlbQHhxXJRbqChrmzuAIkueExkvugtQV4Yj_IXhJh33sNZXG-swNf6rS1AVApMdxmAa3yMZq5bBd9vmic98-fn-CUE3sA9Ruf6eUBi_ZYw"/>
      </div>
      <div>
      <p className="font-label text-xs uppercase tracking-widest text-secondary mb-1">#7732-PQ</p>
      <h4 className="serif text-xl text-on-surface">Lunar Phase Chrono</h4>
      </div>
      </div>
      <div className="flex flex-wrap items-center justify-between md:justify-end gap-12 w-full md:w-auto">
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Date</p>
      <p className="font-body text-on-surface">Aug 12, 2023</p>
      </div>
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Status</p>
      <span className="text-on-surface font-body italic">Delivered</span>
      </div>
      <div className="text-left md:text-right min-w-[80px]">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Total</p>
      <p className="font-body text-on-surface font-bold">$1,200.00</p>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
      </div>
      </div>

      <div className="group bg-surface-container rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-surface-container-high transition-colors duration-300 cursor-pointer">
      <div className="flex items-center gap-6 w-full md:w-auto">
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-lowest flex-shrink-0">
      <img alt="Desk Clock" className="w-full h-full object-cover" data-alt="Art deco style brass desk clock on a dark walnut library table, moody library lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQWfOAv0hUNw1IDXHsdkcDx3MZW0OngAGUgt59XK-5vn1BLAXqbroggsWnMpOJxY5awR_TUsjnFEcg7Vv2sgnYzOuTW9bAtZf9PCprUe6ozxWhsuz_z7rdZ13Ksc2eQV296OgFFb4NWFfy7j_PUQtBz8tipAF1Jjw37E4n7XXbM6BLk5mcp-OE59OYh7DFIgSd25pl_qBY9sIqlEAKITyrugs2uz50dQbi84DRGh81Px8fmmjAfCnXTazQiI7UsrgD5BYIfpURRQ"/>
      </div>
      <div>
      <p className="font-label text-xs uppercase tracking-widest text-secondary mb-1">#5512-AB</p>
      <h4 className="serif text-xl text-on-surface">The Curator's Sundial</h4>
      </div>
      </div>
      <div className="flex flex-wrap items-center justify-between md:justify-end gap-12 w-full md:w-auto">
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Date</p>
      <p className="font-body text-on-surface">May 03, 2023</p>
      </div>
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Status</p>
      <span className="text-on-surface font-body italic">Delivered</span>
      </div>
      <div className="text-left md:text-right min-w-[80px]">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Total</p>
      <p className="font-body text-on-surface font-bold">$850.00</p>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
      </div>
      </div>

      <div className="group bg-surface-container rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-surface-container-high transition-colors duration-300 cursor-pointer">
      <div className="flex items-center gap-6 w-full md:w-auto">
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-lowest flex-shrink-0">
      <img alt="Wall Clock" className="w-full h-full object-cover" data-alt="Minimalist wooden wall clock with hand-carved numbers, bright airy studio background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9R_PRZzwheY5aclfBQXW2qIbwix269ib2XDE04EAL7TVLRpJRUz-WiKT8Q8v6c1UM0YQUQmTbpO0iKGHCXfuadc18LggC-QooC8JO8XRrkcOP0xfo-CbqrNO8Ry_ZKZWaC_TWmWnr4USql40chZWlncGPQbuKyxEoMzmjiQTXlKV1VPXGv81zHP_BIQG0fwQGPiuwL4Bo87rb9ah-oR7FbZ4SbPTD24kAEaGmfyFu_zH2fNEdsuT7UFV9z1K7z7Ti8WmNH8lZAw"/>
      </div>
      <div>
      <p className="font-label text-xs uppercase tracking-widest text-secondary mb-1">#2219-JK</p>
      <h4 className="serif text-xl text-on-surface">Nordic Pendulum</h4>
      </div>
      </div>
      <div className="flex flex-wrap items-center justify-between md:justify-end gap-12 w-full md:w-auto">
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Date</p>
      <p className="font-body text-on-surface">Jan 15, 2023</p>
      </div>
      <div className="text-left md:text-right">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Status</p>
      <span className="text-on-surface font-body italic">Processing</span>
      </div>
      <div className="text-left md:text-right min-w-[80px]">
      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Total</p>
      <p className="font-body text-on-surface font-bold">$420.00</p>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
      </div>
      </div>
      </section>
      </div>
      </main>

      <footer className="bg-stone-200 dark:bg-stone-950 w-full py-12 flex flex-col md:flex-row justify-between items-center px-12 border-t border-stone-300/30">
      <div className="mb-6 md:mb-0">
      <span className="font-serif italic text-xl text-olive-900 dark:text-olive-100">For a Good Time</span>
      <p className="font-sans text-sm tracking-wide opacity-70 mt-2">© 2024 For a Good Time. All moments reserved.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 hover:text-olive-700 transition-all duration-200" href="#">Heritage</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 hover:text-olive-700 transition-all duration-200" href="#">Sustainability</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 hover:text-olive-700 transition-all duration-200" href="#">Care Guide</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 hover:text-olive-700 transition-all duration-200" href="#">Privacy</a>
      </div>
      </footer>
    </div>
  );
}
