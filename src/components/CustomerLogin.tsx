import React from 'react';
import './CustomerLogin.css';

export default function CustomerLogin() {
  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col">

      <main className="flex-grow flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      <div className="hidden md:block space-y-8 pr-12">
      <div className="space-y-4">
      <span className="font-label text-xs uppercase tracking-widest text-primary opacity-80">Welcome Back</span>
      <h1 className="text-6xl font-headline italic tracking-tight text-on-surface leading-tight">
                              Returning to <br/>
      <span className="text-primary-container">The Sanctuary.</span>
      </h1>
      </div>
      <div className="aspect-[4/5] bg-surface-container-highest rounded-xl overflow-hidden relative shadow-sm">
      <img className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="Close-up of a vintage brass mechanical clock on a wooden desk with soft warm morning light casting long shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyTl3jtvkfzsVeD-EzoccUqXAuuEi67-pLHyWR4DEgfDiWGSZKzpC6Lgxuz8bztFp810dreZ_krar7SE9IkMqg-AZ6EBigM1ZtCwrv6hKnSqXhnzMVrPtdUVXRTVSeD0dp6DtIRIrpqnHL6qOnKV2z1qWRv7EfYDvhwhX2oTPiW817IpU7ZN_1wFdEr280ksQ3fXiLOw1Ll-dI3vA4BgFveX9tSamihDNd1BI_OPVIfsoTrsou_BW8RL6sby_lTVvwoiCDX5lAPg"/>
      <div className="absolute inset-0 bg-gradient-to-t from-on-surface/20 to-transparent"></div>
      <div className="absolute bottom-8 left-8 right-8 text-white">
      <p className="font-headline italic text-xl">"Time is a companion that goes with us on a journey."</p>
      </div>
      </div>
      </div>

      <div className="flex flex-col items-center md:items-start space-y-10 w-full max-w-md mx-auto">
      <div className="text-center md:text-left space-y-2">
      <div className="font-serif italic text-3xl mb-4 text-on-surface">For a Good Time</div>
      <h2 className="text-3xl font-headline text-on-surface">Sign In</h2>
      <p className="text-on-surface-variant font-body opacity-80">Please enter your credentials to access your collection.</p>
      </div>
      <form className="w-full space-y-6">
      <div className="space-y-4">
      <div className="group">
      <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2 ml-1" htmlFor="email">Email Address</label>
      <input className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4 text-on-surface font-body focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all duration-300 outline-none" id="email" name="email" placeholder="curator@lifestyle.com" type="email"/>
      </div>
      <div className="group">
      <div className="flex justify-between items-center mb-2 ml-1">
      <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant" htmlFor="password">Password</label>
      <a className="text-[10px] font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors" href="#">Forgot Password?</a>
      </div>
      <input className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4 text-on-surface font-body focus:ring-1 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all duration-300 outline-none" id="password" name="password" placeholder="••••••••" type="password"/>
      </div>
      </div>
      <div className="flex items-center space-x-2 ml-1">
      <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface-container-low" id="remember" type="checkbox"/>
      <label className="text-xs font-body text-on-surface-variant" htmlFor="remember">Remember me for 30 days</label>
      </div>
      <button className="w-full bg-primary hover:bg-primary-container text-on-primary font-label uppercase tracking-widest text-sm py-5 rounded-full shadow-lg shadow-primary/10 transition-all duration-300 active:scale-[0.98]" type="submit">
                              Sign In
                          </button>
      </form>
      <div className="w-full pt-8 border-t border-outline-variant/20 text-center md:text-left">
      <p className="text-sm font-body text-on-surface-variant">
                              New to the sanctuary? 
                              <a className="text-primary font-bold ml-1 hover:underline underline-offset-4" href="#">Create an account</a>
      </p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
      <div className="p-4 rounded-xl bg-surface-container-low flex items-center space-x-3 group cursor-pointer hover:bg-surface-container-high transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
      <span className="material-symbols-outlined text-sm text-secondary">help</span>
      </div>
      <span className="text-[10px] font-label uppercase tracking-tighter text-on-surface-variant">Support</span>
      </div>
      <div className="p-4 rounded-xl bg-surface-container-low flex items-center space-x-3 group cursor-pointer hover:bg-surface-container-high transition-colors">
      <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
      <span className="material-symbols-outlined text-sm text-secondary">verified_user</span>
      </div>
      <span className="text-[10px] font-label uppercase tracking-tighter text-on-surface-variant">Privacy</span>
      </div>
      </div>
      </div>
      </div>
      </main>

      <footer className="bg-stone-200 dark:bg-stone-950 text-olive-900 dark:text-olive-100 font-sans text-sm tracking-wide w-full py-12 mt-auto flex flex-col md:flex-row justify-between items-center px-12 border-t border-stone-300/30">
      <div className="mb-6 md:mb-0">
      <span className="font-serif italic text-xl">For a Good Time</span>
      </div>
      <div className="flex flex-wrap justify-center gap-8 mb-6 md:mb-0">
      <a className="opacity-70 hover:opacity-100 hover:text-olive-700 transition-opacity ease-in-out duration-200" href="#">Heritage</a>
      <a className="opacity-70 hover:opacity-100 hover:text-olive-700 transition-opacity ease-in-out duration-200" href="#">Sustainability</a>
      <a className="opacity-70 hover:opacity-100 hover:text-olive-700 transition-opacity ease-in-out duration-200" href="#">Care Guide</a>
      <a className="opacity-70 hover:opacity-100 hover:text-olive-700 transition-opacity ease-in-out duration-200" href="#">Privacy</a>
      </div>
      <div className="opacity-50 text-xs">
                  © 2024 For a Good Time. All moments reserved.
              </div>
      </footer>
    </div>
  );
}
