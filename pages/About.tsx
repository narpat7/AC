
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-700">
      <section className="px-6 md:px-20 lg:px-40 py-12 md:py-20 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl flex flex-col gap-10 lg:flex-row items-center">
          <div className="flex flex-col gap-6 lg:w-1/2">
            <div className="flex flex-col gap-4">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Established 1998</span>
              <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                Keeping Your Home Cool for Generations
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-[540px]">
                What started as a one-van operation has grown into the region's most trusted HVAC team. We're dedicated to reliable solutions with a focus on honesty and comfort.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">Meet Our Team</button>
              <button className="border border-slate-300 dark:border-slate-700 px-8 py-3 rounded-lg font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Read Reviews</button>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-xl shadow-2xl" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAzgymNns4U-t-eKyQettfwF-bTyZwsdY69Wvs6aRURKAg_uCXeApEgqNMBQTnN8093gPbVpLlS99kAfkr5x0EW1qEthJR0VODolg3888ciI7EuGs5nCAwLLII4JpXlpVHfjG08z_KK0STGTJWczp351_bolHs0KpVjn6bd_GpNrBd26cHuWjbIQRrWLsMgAZtSBL73uhY6Ks38Cc0c7tj3bvBkRX8h3cjQyGrHcIPVyIlXXHBikOcC0z6nKObS1UCZoqtCZm9W2scM")' }}
              ></div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl hidden md:block border dark:border-slate-700">
                <p className="text-primary text-3xl font-black">25+</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 lg:px-40 py-10 bg-primary/5 dark:bg-primary/10">
        <div className="mx-auto max-w-7xl flex flex-wrap gap-6 justify-between">
          {[
            { label: 'Certified Techs', val: '50+', icon: 'verified' },
            { label: 'Happy Customers', val: '10k+', icon: 'sentiment_satisfied' },
            { label: 'Response Time', val: '< 2 Hours', icon: 'schedule' },
            { label: 'Areas Served', val: '24 Cities', icon: 'location_on' }
          ].map((stat, idx) => (
            <div key={idx} className="flex min-w-[200px] flex-1 flex-col gap-2 rounded-xl p-8 bg-white dark:bg-background-dark border border-slate-200 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">{stat.icon}</span>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              <p className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold">{stat.val}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-20 lg:px-40 py-20 bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-6 text-slate-900 dark:text-white">Our Mission & Values</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              We don't just fix machines; we restore comfort and peace of mind. Our company is built on three core pillars that guide every service call we make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Unmatched Integrity', icon: 'shield', desc: 'We provide honest assessments and transparent pricing. No hidden fees, no unnecessary repairs, ever.' },
              { title: 'Technical Excellence', icon: 'engineering', desc: 'All our technicians are NATE-certified and undergo continuous training on the latest HVAC technologies.' },
              { title: 'Community Focus', icon: 'support_agent', desc: 'As a local business, we treat every customer like a neighbor. Your comfort is our personal responsibility.' }
            ].map((value, idx) => (
              <div key={idx} className="flex flex-col gap-4 p-8 bg-background-light dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-colors">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{value.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 lg:px-40 py-20 bg-background-light dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl">
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-white overflow-hidden relative shadow-2xl">
            <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
              <div className="md:w-1/2 flex flex-col gap-6">
                <h2 className="text-3xl font-black">Our Service Area</h2>
                <p className="text-white/80 text-lg">
                  Based in the heart of the city, we cover a 50-mile radius across the tri-state area. Check if your neighborhood is within our rapid-response zone.
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {['Downtown Core', 'North Hills', 'River District', 'Sunset Valley', 'West Heights', 'East Shore'].map(area => (
                    <div key={area} className="flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-xs">location_on</span> {area}
                    </div>
                  ))}
                </div>
                <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold w-fit mt-4 hover:bg-slate-100 transition-colors">View Detailed Map</button>
              </div>
              <div className="md:w-1/2 h-64 md:h-80 w-full rounded-xl bg-slate-200 overflow-hidden shadow-inner border border-white/20">
                <div 
                  className="w-full h-full bg-cover bg-center grayscale contrast-125 opacity-40 mix-blend-multiply transition-transform hover:scale-110 duration-1000" 
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDLg4A3dQf8MTuc25XNsZMD-v0E1CEcj-wWn7ktuEMvmRtsjJwZucwwyJsQvf8NNXj7S3OAZHk5cvzsf7mMRFENkspzAUxv5hlQlKx3KXC6xRZCGK-qy_xezdMY84zWg_l1SknCp4fANOg-V9jZbeg4XtrEo-A8NwJp6OcWSmBMgxwPA4CpsLnM_bFFHKdSDLSpqczBaSi9rmjtpHqbLOKcEK-9wzPWeXm-tEJiskofN1w6PPCIFaJBt73i3FP4OWkVyjy2Yz066eif")' }}
                ></div>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 size-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
