
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', phone: '', message: '' });
    }, 5000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-700">
      <section className="bg-white dark:bg-background-dark py-12 md:py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
            Contact Our Repair Experts
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Fast, reliable service for your home or business. We're here 24/7 for your emergency AC needs.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
              <span className="material-symbols-outlined text-primary">mail</span>
              Send us a message
            </h2>
            
            {submitted ? (
              <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 p-6 rounded-lg text-center animate-in fade-in">
                <span className="material-symbols-outlined text-4xl mb-2">check_circle</span>
                <p className="font-bold text-lg">Thank you!</p>
                <p>Your request has been sent. Our team will contact you shortly.</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                    <input 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3 text-slate-900 dark:text-white" 
                      placeholder="John Doe" 
                      type="text" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number</label>
                    <input 
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3 text-slate-900 dark:text-white" 
                      placeholder="(555) 000-0000" 
                      type="tel" 
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                  <textarea 
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3 text-slate-900 dark:text-white" 
                    placeholder="How can we help you today?" 
                    rows={4}
                  ></textarea>
                </div>
                <button 
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95" 
                  type="submit"
                >
                  Send Request
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              <a className="flex items-center gap-4 p-6 bg-primary/10 border border-primary/20 rounded-xl hover:bg-primary/20 transition-colors group" href="tel:+15550000000">
                <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Call Now</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">(555) 000-0000</p>
                </div>
              </a>
              <a className="flex items-center gap-4 p-6 bg-green-500/10 border border-green-500/20 rounded-xl hover:bg-green-500/20 transition-colors group" href="https://wa.me/15550000000">
                <div className="size-12 rounded-full bg-green-500 flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[#25D366] text-white">chat</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-green-600">WhatsApp</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">Chat With Us</p>
                </div>
              </a>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Our Location</h3>
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">CoolAir Headquarters</p>
                      <p className="text-slate-600 dark:text-slate-400">123 Frosty Lane, Arctic District<br/>Miami, FL 33101</p>
                    </div>
                  </div>
                </div>
                <hr className="border-slate-100 dark:border-slate-800"/>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Business Hours</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Monday - Friday</span>
                      <span className="font-bold text-slate-900 dark:text-white">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Saturday</span>
                      <span className="font-bold text-slate-900 dark:text-white">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Sunday</span>
                      <span className="font-bold text-primary">Emergency Only</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="w-full h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg bg-slate-200 relative group">
          <div 
            className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-[2s]" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCGRfbuFa33QhJurVCVOtNacaUmEuOBMORuBD8VuQXJ40fRr6oK7mo5_B5gxD35XmrY0-W4O88u-9n7SniPDHOakHVGb0Oq1n10hAczi0tVEpwTuiUGgB43aMl8_21ALjyu0qgOR-t1noqT9pS4nqqsPdnuEhYTYSZocHk0IeoSwwwuGKVZ4A0s9tFTJiDC6KOCmJ0WRFDGPL1sNVxCRN1QXy2buxlhswaFVsUNkHO1eZxim-tL8BTJMRuhZSAyO7MbZrveArAb8gqW')" }}
          ></div>
          <div className="absolute inset-0 bg-slate-900/10 pointer-events-none"></div>
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 rounded-xl shadow-xl flex items-center gap-4">
            <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">directions</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Find the fastest route</p>
              <a className="text-xs text-primary font-semibold hover:underline" href="#">Open in Google Maps</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
