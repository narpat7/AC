
import React from 'react';
import { Page } from '../types';

const Services: React.FC = () => {
  const allServices = [
    { title: 'Residential AC Repair', icon: 'home_repair_service', desc: 'Fast and reliable repair services for all major brands. We diagnose and fix cooling issues quickly to restore your comfort.' },
    { title: 'Commercial HVAC', icon: 'corporate_fare', desc: 'Custom heating and cooling solutions for businesses, offices, and industrial spaces. Scaled for efficiency and performance.' },
    { title: 'Regular Maintenance', icon: 'calendar_month', desc: 'Preventative tune-ups to keep your system running efficiently, lower energy bills, and extend the lifespan of your unit.' },
    { title: 'Air Quality Testing', icon: 'air', desc: 'Filtration and purification systems to remove pollutants, allergens, and odors, ensuring you breathe healthy air.' },
    { title: 'Emergency Support', icon: 'emergency_home', desc: 'AC failure in a heatwave? Our emergency technicians are available 24/7 to get your system back online immediately.' },
    { title: 'Smart Thermostats', icon: 'nest_thermostat', desc: 'Installation and setup of smart home climate controls for better energy management and remote monitoring via your phone.' }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="relative bg-white dark:bg-background-dark py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                Professional HVAC Solutions
              </span>
              <h1 className="text-4xl font-black leading-tight text-slate-900 dark:text-white lg:text-6xl">
                Expert Air Conditioning <span className="text-primary">Services</span>
              </h1>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                From routine maintenance to emergency repairs and smart home integration, our certified technicians ensure your comfort all year round with reliable, fast, and affordable HVAC care.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button className="rounded-xl bg-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-95">
                  Get a Free Estimate
                </button>
                <a href="tel:5551234567" className="flex items-center gap-2 rounded-xl border border-slate-200 px-8 py-4 text-base font-bold text-slate-700 transition-all hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-primary">call</span>
                  (555) 123-4567
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="aspect-[4/3] rounded-3xl bg-slate-200 bg-cover bg-center shadow-2xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDKcwfI_v-GlhFkbaCOsAOoYsU89tkQGdRyh7b41T7G1IwoJQvNyHgvz_WCHzv5wROMZL5LofmDyHLevj0SxNJfr4E3Z73pHYuMSnbbPPY56E1GWP1aoZ-tGNidHcF-pLtu6qosyHFCqQbZyhf1QiJmtB53c4fqHvU6oW6sVv2ZMuDZXzY14ngGQYx6HRSsvleAuLLxH2man9Xm16NoTNJplx2kKavO5kSNzHjtNmuTG4cI2g_rqEV-ZsaWvC7TNUqoH5ILRA93z5QB")' }}>
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-800 border dark:border-slate-700">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Certified Professionals</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">100% Satisfaction Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-light py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white lg:text-4xl">Our Comprehensive Services</h2>
            <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-primary"></div>
            <p className="mx-auto mt-6 max-w-2xl text-slate-600 dark:text-slate-400">
              We offer a full range of heating, cooling, and air quality services tailored to meet your residential and commercial needs.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service, idx) => (
              <div key={idx} className="group flex flex-col rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-background-dark dark:shadow-none border border-slate-100 dark:border-slate-800">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{service.title}</h3>
                <p className="mb-6 text-slate-600 dark:text-slate-400">
                  {service.desc}
                </p>
                <a className="mt-auto flex items-center gap-1 font-bold text-primary group-hover:underline" href="#contact">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary py-16 text-white lg:py-20">
        <div className="absolute -right-20 -top-20 opacity-10">
          <span className="material-symbols-outlined text-[300px]">ac_unit</span>
        </div>
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2 className="text-3xl font-black lg:text-5xl">Need Immediate Assistance?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            Our team is on standby and ready to help you with any HVAC emergency or professional installation. Call us now or request a free quote online.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#contact" className="rounded-xl bg-white px-10 py-4 text-lg font-black text-primary transition-all hover:scale-105 active:scale-95">
              Request Service
            </a>
            <a href="tel:5551234567" className="flex items-center gap-3 rounded-xl border-2 border-white/40 px-10 py-4 text-lg font-bold text-white transition-all hover:bg-white/10">
              <span className="material-symbols-outlined">call</span>
              (555) 123-4567
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm font-medium text-white/70">
            <div className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span> Upfront Pricing</div>
            <div className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span> 24/7 Availability</div>
            <div className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span> Licensed & Insured</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
