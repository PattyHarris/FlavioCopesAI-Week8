import React from 'react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  return (
    <div className="bg-background text-on-background min-h-screen flex overflow-hidden">

      <aside className="hidden md:flex h-screen w-64 border-r-0 bg-stone-100 dark:bg-stone-900 flex-col py-8 shrink-0">
      <div className="px-8 mb-10">
      <h1 className="font-serif text-lg text-stone-900 dark:text-stone-50">Curator Portal</h1>
      <p className="font-sans uppercase tracking-widest text-[10px] text-stone-500 mt-1">Managing Timelessness</p>
      </div>
      <div className="flex-1 space-y-1">
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="dashboard">dashboard</span>
                      Dashboard
                  </a>
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="watch">watch</span>
                      Inventory
                  </a>
      <a className="flex items-center bg-stone-50 dark:bg-stone-800 text-olive-800 dark:text-olive-200 font-bold rounded-l-full ml-4 pl-4 py-3 font-sans uppercase tracking-widest text-xs translate-x-1 transition-transform" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="receipt_long">receipt_long</span>
                      Customer Orders
                  </a>
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="leaderboard">leaderboard</span>
                      Analytics
                  </a>
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="settings">settings</span>
                      Settings
                  </a>
      </div>
      <div className="px-8 mb-8">
      <button className="w-full bg-primary text-on-primary py-3 rounded-full font-sans uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-primary-container transition-all duration-300">
      <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
                      New Listing
                  </button>
      </div>
      <div className="mt-auto border-t border-stone-200 dark:border-stone-800 pt-6">
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="help">help</span>
                      Support
                  </a>
      <a className="flex items-center text-stone-500 dark:text-stone-400 pl-8 py-3 hover:text-olive-600 dark:hover:text-olive-400 transition-colors font-sans uppercase tracking-widest text-xs" href="#">
      <span className="material-symbols-outlined mr-3 text-lg" data-icon="logout">logout</span>
                      Logout
                  </a>
      </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-surface relative">

      <header className="sticky top-0 z-30 px-8 py-6 flex justify-between items-center bg-surface/80 backdrop-blur-xl">
      <div>
      <h2 className="text-3xl font-serif italic text-on-surface">Order Archive</h2>
      <p className="text-sm text-on-surface-variant font-body">Reviewing 24 new entries today</p>
      </div>
      <div className="flex items-center gap-4">
      <div className="relative">
      <input className="bg-surface-container-highest border-none rounded-sm px-4 py-2 pl-10 text-sm focus:ring-1 focus:ring-primary/40 w-64 placeholder:text-outline" placeholder="Search orders..." type="text"/>
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg" data-icon="search">search</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-primary-fixed">
      <img alt="Admin Portrait" className="w-full h-full object-cover" data-alt="professional portrait of a middle-aged curator with glasses and a warm smile in a sunlit art gallery office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdGBW0zicpXz5Pj6DE4VbYxAzSTtqvIVHzGvoHwTV22MxWnJg-xWeZ0SMEHekxo-Wd37AXm1lbBwDOliYRoYcGbZsrkC64adOpalaC_NbezivU8KVx6Fl_FSFLutNcs30j0xwsa-u3XluncFoAg7riWRMkjJq61-_QRl7IEz6HoKlnWumItGuWdeTMfTo78JWsUOosA1jK9scaLJsWdZkB6n2ymQ86ASfyAmqE8rxfCHLuygi7Cce5B-SUFjUnSX84Hs5nCE5oOw"/>
      </div>
      </div>
      </header>
      <div className="px-8 pb-12 space-y-8">

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
      <div className="relative z-10">
      <span className="font-sans uppercase tracking-widest text-[10px] text-secondary font-bold">Total Sales</span>
      <div className="text-4xl font-serif italic mt-2 text-on-surface">$142,890.00</div>
      </div>
      <div className="flex items-center text-primary text-xs font-bold gap-1 relative z-10">
      <span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
                              +12.5% vs last month
                          </div>
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <span className="material-symbols-outlined text-9xl" data-icon="payments">payments</span>
      </div>
      </div>

      <div className="bg-surface-container p-8 rounded-xl flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
      <div className="relative z-10">
      <span className="font-sans uppercase tracking-widest text-[10px] text-secondary font-bold">Pending Shipments</span>
      <div className="text-4xl font-serif italic mt-2 text-on-surface">18</div>
      </div>
      <div className="flex items-center text-on-secondary-container text-xs font-bold gap-1 relative z-10">
      <span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span>
                              Avg. dispatch 1.2 days
                          </div>
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <span className="material-symbols-outlined text-9xl" data-icon="local_shipping">local_shipping</span>
      </div>
      </div>

      <div className="bg-surface-container-highest p-8 rounded-xl flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
      <div className="relative z-10">
      <span className="font-sans uppercase tracking-widest text-[10px] text-secondary font-bold">New Customers</span>
      <div className="text-4xl font-serif italic mt-2 text-on-surface">342</div>
      </div>
      <div className="flex items-center text-primary text-xs font-bold gap-1 relative z-10">
      <span className="material-symbols-outlined text-sm" data-icon="group_add">group_add</span>
                              Growing sanctuary community
                          </div>
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <span className="material-symbols-outlined text-9xl" data-icon="auto_awesome">auto_awesome</span>
      </div>
      </div>
      </section>

      <section className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(37,26,1,0.04)]">

      <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-outline-variant/10">
      <div className="flex items-center gap-6">
      <button className="text-sm font-sans uppercase tracking-widest text-primary font-bold border-b-2 border-primary pb-1">All Orders</button>
      <button className="text-sm font-sans uppercase tracking-widest text-outline hover:text-on-surface transition-colors">Processing</button>
      <button className="text-sm font-sans uppercase tracking-widest text-outline hover:text-on-surface transition-colors">Shipped</button>
      <button className="text-sm font-sans uppercase tracking-widest text-outline hover:text-on-surface transition-colors">Completed</button>
      </div>
      <div className="flex items-center gap-3">
      <div className="flex items-center bg-surface-container-low px-4 py-2 rounded-lg text-xs font-bold text-on-surface-variant gap-2">
      <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
                                  Oct 1, 2023 - Oct 31, 2023
                              </div>
      <button className="flex items-center border border-outline-variant/30 px-4 py-2 rounded-lg text-xs font-bold text-on-surface-variant gap-2 hover:bg-surface-container transition-colors">
      <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
                                  More Filters
                              </button>
      </div>
      </div>

      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-low/50">
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline">Order ID</th>
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline">Date</th>
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline">Customer</th>
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline">Status</th>
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline">Total</th>
      <th className="px-8 py-4 font-sans uppercase tracking-widest text-[10px] text-outline text-right">Action</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-outline-variant/5">

      <tr className="group hover:bg-surface-container-low/30 transition-colors">
      <td className="px-8 py-6">
      <span className="text-sm font-bold text-on-surface">#FT-8821</span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm text-on-surface-variant">Oct 24, 2023</span>
      </td>
      <td className="px-8 py-6">
      <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-tertiary-container/30 flex items-center justify-center text-xs font-bold text-on-tertiary-container">EP</div>
      <div>
      <div className="text-sm font-bold text-on-surface">Eleanor P.</div>
      <div className="text-xs text-outline">eleanor@heritage.com</div>
      </div>
      </div>
      </td>
      <td className="px-8 py-6">
      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-secondary-container text-on-secondary-container">
      <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2"></span>
                                              Processing
                                          </span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm font-serif italic text-on-surface">$1,450.00</span>
      </td>
      <td className="px-8 py-6 text-right">
      <button className="p-2 text-outline hover:text-primary transition-colors">
      <span className="material-symbols-outlined" data-icon="visibility">visibility</span>
      </button>
      </td>
      </tr>

      <tr className="group hover:bg-surface-container-low/30 transition-colors">
      <td className="px-8 py-6">
      <span className="text-sm font-bold text-on-surface">#FT-8819</span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm text-on-surface-variant">Oct 23, 2023</span>
      </td>
      <td className="px-8 py-6">
      <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-container/30 flex items-center justify-center text-xs font-bold text-on-primary-container">JW</div>
      <div>
      <div className="text-sm font-bold text-on-surface">Julian W.</div>
      <div className="text-xs text-outline">j.wilde@studio.net</div>
      </div>
      </div>
      </td>
      <td className="px-8 py-6">
      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary-fixed text-on-primary-fixed">
      <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                                              Shipped
                                          </span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm font-serif italic text-on-surface">$2,100.00</span>
      </td>
      <td className="px-8 py-6 text-right">
      <button className="p-2 text-outline hover:text-primary transition-colors">
      <span className="material-symbols-outlined" data-icon="visibility">visibility</span>
      </button>
      </td>
      </tr>

      <tr className="group hover:bg-surface-container-low/30 transition-colors">
      <td className="px-8 py-6">
      <span className="text-sm font-bold text-on-surface">#FT-8815</span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm text-on-surface-variant">Oct 22, 2023</span>
      </td>
      <td className="px-8 py-6">
      <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-secondary-fixed/30 flex items-center justify-center text-xs font-bold text-on-secondary-fixed">MB</div>
      <div>
      <div className="text-sm font-bold text-on-surface">Marcus B.</div>
      <div className="text-xs text-outline">marcus.b@design.com</div>
      </div>
      </div>
      </td>
      <td className="px-8 py-6">
      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-200 text-stone-600">
      <span className="w-1.5 h-1.5 rounded-full bg-stone-400 mr-2"></span>
                                              Delivered
                                          </span>
      </td>
      <td className="px-8 py-6">
      <span className="text-sm font-serif italic text-on-surface">$890.00</span>
      </td>
      <td className="px-8 py-6 text-right">
      <button className="p-2 text-outline hover:text-primary transition-colors">
      <span className="material-symbols-outlined" data-icon="visibility">visibility</span>
      </button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>

      <div className="px-8 py-6 flex justify-between items-center border-t border-outline-variant/10">
      <span className="text-xs text-outline font-body">Showing 1 to 10 of 248 entries</span>
      <div className="flex gap-2">
      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-outline hover:bg-surface-container transition-colors">
      <span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span>
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary text-xs font-bold">1</button>
      <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-xs text-on-surface-variant">2</button>
      <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-xs text-on-surface-variant">3</button>
      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/30 text-outline hover:bg-surface-container transition-colors">
      <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
      </button>
      </div>
      </div>
      </section>
      </div>

      <footer className="w-full py-12 mt-auto bg-stone-200 dark:bg-stone-950 flex flex-col md:flex-row justify-between items-center px-12 border-t border-stone-300/30">
      <div className="mb-6 md:mb-0">
      <span className="font-serif italic text-xl text-olive-900 dark:text-olive-100">For a Good Time</span>
      <p className="font-sans text-sm tracking-wide opacity-70 mt-1">© 2024 For a Good Time. All moments reserved.</p>
      </div>
      <div className="flex gap-8">
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 transition-opacity" href="#">Heritage</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 transition-opacity" href="#">Sustainability</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 transition-opacity" href="#">Care Guide</a>
      <a className="font-sans text-sm tracking-wide text-olive-900 dark:text-olive-100 opacity-70 hover:opacity-100 transition-opacity" href="#">Privacy</a>
      </div>
      </footer>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest border-t border-outline-variant/10 px-6 flex justify-around items-center z-50">
      <a className="flex flex-col items-center text-outline" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      </a>
      <a className="flex flex-col items-center text-primary" href="#">
      <span className="material-symbols-outlined" data-icon="receipt_long" style={{fontVariationSettings: "'FILL' 1"}}>receipt_long</span>
      </a>
      <a className="flex flex-col items-center text-outline" href="#">
      <span className="material-symbols-outlined" data-icon="watch">watch</span>
      </a>
      <a className="flex flex-col items-center text-outline" href="#">
      <span className="material-symbols-outlined" data-icon="person">person</span>
      </a>
      </nav>
    </div>
  );
}
