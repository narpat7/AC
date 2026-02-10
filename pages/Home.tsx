
import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="px-6 md:px-20 lg:px-40 py-12 lg:py-24 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl flex flex-col gap-10 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-8 flex-1">
            <div className="flex flex-col gap-4">
              <span className="text-primary font-bold text-sm tracking-widest uppercase">Certified Technicians</span>
              <h1 className="text-slate-900 dark:text-white text-4xl font-black leading-[1.1] tracking-tight md:text-6xl">
                AC Repair & Services in Your City
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg font-normal leading-relaxed max-w-[540px]">
                Reliable cooling solutions at your doorstep. We offer fast, affordable, and professional HVAC services with a 60-minute response guarantee.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`#${Page.Contact}`}
                className="flex min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-full h-14 px-8 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
              >
                <span className="material-symbols-outlined">call</span>
                <span className="truncate">Call Now</span>
              </a>
              <a 
                href="https://wa.me/15550000000"
                target="_blank"
                rel="noreferrer"
                className="flex min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-full h-14 px-8 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 text-lg font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                <span className="material-symbols-outlined text-[#25D366]">chat</span>
                <span className="truncate">WhatsApp</span>
              </a>
            </div>
          </div>
          <div className="w-full flex-1">
            <div 
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-3xl shadow-2xl relative overflow-hidden" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHKbqplP6zSox1Ennl6qu2VnthiugWlP98zNp3nNJzcus0INRFt3Ln86SiWFyfO1nOaVVTWkc5XwSzb069BebOpVXH0NNtsL0e-TsrATxCx4Exfw57McFH3C7sPf0RD6m3Xfv8b90Fnqjc34j4XE4fyo6kv0K4v-ffgU4mI7Gv7zOxuphgyaSZhKKOk9rRZdm0lsFHlnHGRTYvd_4eEJAZ5_yvjzgz2_ubnxg-NgudhWe7PpWzqd_g0RV_ulBl1ngk0wmUKwze4kt9")' }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 md:px-20 lg:px-40 py-20 bg-background-light dark:bg-slate-900/30">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center">
            <h2 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Our Expert Services</h2>
            <div className="h-1.5 w-20 bg-primary mx-auto rounded-full"></div>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Comprehensive cooling solutions tailored to your home and business needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'AC Repair', icon: 'build', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2D5ukqiCkkWK2xczhDXOHcPPL3g2r26eXIPDVZEhfD7xKyA68ZdURkA_M2bDaTiqmwyalpO7mDBkkVm8SPsjlH-cSqgatJ9-oS4Lo3jU2AEF_Cwo6Ozl8l2PGbmZul8hV4yb1x4aOG0RYg99Fkp9l-sPvtRaaw7Xv8Y2H-qFVrQqr_u3Px79IdvGvqvx00UxRe2F1rcWW_6rfN9RUdySsA7Yjphxh3A510re-bfCFNPBz27u8NkC5auma6zZz1nEig8ZK6jHujJev', desc: 'Fixing leaks, unusual noises, and electrical faults with precision.' },
              { title: 'AC Installation', icon: 'home_repair_service', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD3sWXs3bSVffJ6_L2lL4xNX_sk7FdBFVH75Mv1lt7L1kb5gIghl07YOQkvRKvj0wNeJYHXH0Qpe1Y95dH6Dol4dscYK6AtkexeQgOQj69a_GcIuISTyLxh0tnmBp__q8g4KfKJLBYCzBJu7--ZXGsng0xCxAadD9gJGZGOMW2SdO98oz-c5PWhkcnMOv5_htbNxR4kd4zk7PB5AXj3z0V1Aa5LPkSWPyA8QslXBfEXOjEPY36Hh_6riIJnj6A5ALiQnwqR6BFyfes', desc: 'Expert setup for split, window, and central units for optimal airflow.' },
              { title: 'AC Gas Filling', icon: 'gas_meter', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf4zcaay7a4mGjcwiXxaIx9cbuwyVA4lz3wOO17j_8u85C1LuI2UavWPh40DzCgOSUacy50asH3KIvKVhlO-U0PE18S6X2rbmVaimXtuMz8-iWCjz6X-SQp5lhtc0e6K4u3b_LHanD61vuDqvs0PDG60xQwmu1X50B4D55Vrnkk4S2oyOO3ihebDF8B6EY2bLT6OeiaTHztlu_l5F1eIx75OCz9tk-XjFfZpoF5efqf0SvsOt1185qbSjIwFOo50mVvjItqHlHEVHr', desc: 'Quality refrigerant refills to restore your cooling efficiency instantly.' },
              { title: 'AC Maintenance', icon: 'settings_suggest', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ2XcNuS7wE2oMJ942zRIMZa_kGwUcgiftPhvB0xgXqhnybIebUpyBenb-uGjKPaZjoOS17K3stro9MOzXJmWEfLFMlw5kSn4KaGXPHf5kS8qytCGtnNSaX6LDgK0LZmmu356EO06qcOTs9YeyMSdpX6CbGvXhAX_D3_pTvXvLWE8yen5CpIW5R_VhPWjwOvRozkXYXkuzqJ7m14tHqh5zz0fjz4ZZtEwZKFyorGU2WKvKfu4Vw_7S0vAtMyZsFH_1ij8cPNJDIysy', desc: 'Seasonal performance tune-ups and deep cleaning for longevity.' }
            ].map((service, idx) => (
              <div key={idx} className="group flex flex-col bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
                <div className="h-48 overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={service.img} alt={service.title} />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-primary mb-3">
                    <span className="material-symbols-outlined">{service.icon}</span>
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold">{service.title}</h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <a href={`#${Page.Services}`} className="text-primary text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 md:px-20 lg:px-40 py-20 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 text-center mb-16">
            <h2 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Why Choose CoolAir</h2>
            <p className="text-slate-600 dark:text-slate-400 text-base font-normal max-w-[720px] mx-auto">We combine technical expertise with a commitment to customer satisfaction and transparency.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Experienced Team', icon: 'verified_user', desc: 'Over 10 years of hands-on expertise in all major AC brands.' },
              { title: 'Affordable Rates', icon: 'payments', desc: 'No hidden charges. Transparent pricing and competitive quotes.' },
              { title: 'Fast Service', icon: 'bolt', desc: 'Emergency repairs with our 60-minute arrival guarantee.' },
              { title: 'Genuine Parts', icon: 'precision_manufacturing', desc: 'We only use 100% original manufacturer spare parts.' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col gap-5 rounded-2xl border border-primary/10 bg-background-light dark:bg-slate-800/50 p-8 shadow-sm hover:border-primary/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-20 lg:px-40 py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-16 text-center text-white shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10 flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-3xl">Don't sweat the heat! Get your AC fixed today.</h2>
            <p className="text-white/80 text-lg max-w-xl font-medium">Join 5,000+ happy customers who trust CoolAir for their comfort.</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <a href={`#${Page.Contact}`} className="bg-white text-primary px-10 py-4 rounded-full font-black text-lg hover:bg-slate-50 transition-colors shadow-lg">Schedule Service</a>
              <a href={`tel:+15550000000`} className="bg-primary/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-black text-lg hover:bg-primary/30 transition-colors">Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
