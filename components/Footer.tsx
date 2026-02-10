
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                <span className="material-symbols-outlined text-sm">ac_unit</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">CoolAir AC Pros</h2>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your local experts in high-quality air conditioning installation, maintenance, and repair services for over 15 years.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 transition-colors" href="#home">Home</a></li>
              <li><a className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 transition-colors" href="#services">Our Services</a></li>
              <li><a className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 transition-colors" href="#gallery">Gallery</a></li>
              <li><a className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 transition-colors" href="#about">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary text-base">location_on</span>
                123 Cooling St, Frost City
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary text-base">phone</span>
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary text-base">mail</span>
                support@coolairpros.com
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Follow Us</h3>
            <div className="mt-4 flex gap-4">
              <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" href="#">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
              </a>
              <a className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" href="#">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-8 text-center md:flex md:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © 2026 CoolAir AC Professionals. All rights reserved. 
          </p>
          <div className="mt-4 md:mt-0 flex justify-center gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
