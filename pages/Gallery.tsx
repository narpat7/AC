
import React, { useState } from 'react';
import { GalleryItem } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const galleryItems: GalleryItem[] = [
    { id: 1, title: 'Precision Coil Cleaning', category: 'Maintenance', description: 'Deep cleaning to improve air quality and efficiency.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVNymWHcaOlVzJFVU05geadmt3J51wmzf98kPdidVB_sJ_iMabFpBrAxEUwgdDge2dC4KMp0AgRsfTvCf7eTXlxXDD2tWvAAdVcc8F-GeXcLgBOcMg29766hICY-7clfSkpJRVpFkbv5rHWskEWaNVDy58Dz9-vQio2V15FZGUcz6QjkdgDoSY_fQCHAbHHj7JGGxMdsgEdZSS_QddQynYrQeaWRRXHo0kp3r1b7ApVIVtSuv8CQN5v0M17Dq58gf3kkn0JxEeoDz8' },
    { id: 2, title: 'Modern Split System', category: 'Installations', description: 'Clean installation of a high-efficiency 5-star unit.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8pIn3HQqWTOb6uXtAObN-q-SZpYktVLIwdSS4OKLzNMGlngc9sb89t5lnoH-zviYDRCxaMoSjefENrA4utqetXguWjKYvF1vnM8OdFgc6yB4XJ56xJPmKn5XpW43MFqSWhCYmDNUW7Dnvfm8-L3J3rj2EdkXE9Gcv_pWS_v_hoWFAx041GthKhsCqvNTZdLZ-d-emtKMRvkH0tgCrILrMbfRqiQYuYITeVatee0edIF_l_STfnmh9XUkLYuK46hG5Jo4J6P5UDiXY' },
    { id: 3, title: 'Diagnostic Experts', category: 'Our Team', description: 'Our team uses the latest technology for fast repairs.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMo9GF9hfvGxvHFD1UU1plJp-K3UrRd4W-nkbdj_ujKa2wIBo2dbhP3wn_mAKE-WrK2tFYU-W-gLkZH7dMRgB5Apayu5oQ0vJ0Ay5xadsJeHsPyICaZVvUnOGvzhU6VujOz9RynxZP6KB7LYeacwfm_mO0bKF0u-uOq1dZrbfpL3sCm07EttkOguVO09TIiVGL8BelYTtUgoKeiv66kg9VuxQYmEkD1RZjVbGNWD37A6YmQOV4EzcUIXA6ADDOo5oJkqJ-DlMLo58t' },
    { id: 4, title: 'Always On The Move', category: 'Fleet', description: 'Equipped and ready to reach you within the hour.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk4GjmYd938iiKQmbyZDtqVG7Of3ZKzxF1UXurF3TlURdFm38QBmlhGD7QSpNkO9lRohIKtS9ePnXoPeqFjSLSZMnQVMiz8smfk11vsvZ1qvcF7Y27p1xDtGpdphzdg93swwsd2OnRCY9iCjdRIG56yZbnKy_Tlln6boZHnhRDWdc35_W81uhQik9YQbLeLa8ovvEcWyj_zV6ZHCGsLHR4SiY97_Pb4tp04BBA8rfe5fab4ZWwKGZ3P2xbZTVCn3Fdl1e4nBA17-5_' },
    { id: 5, title: 'Thermostat Calibration', category: 'Maintenance', description: 'Optimizing settings for maximum energy savings.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUlbUF_0eP9ZdbZ9wMQlO_y7Tt-2o3kbH5bv3ZwCFEVzr7ui8O2v8psn-DHhpBZvg-jYr83al451CC3J8CiDt8PsEud95ZZn7GdAoN1XfxafRMgCv_WyRnz3WufAk0BxcqcPbmxXQUVOUYo565ZuwjPVqWoNVeGsGkWZhZwkNhVz3oV6ESFXVWzF4Cc4bX2wsgQ05trozF0-gZqYqVGM9axXR2N4KEQkrNFs1Jub87HltdUmFsbxJTt4X-K5fZQpVwyPqD4ZxmlJQA' },
    { id: 6, title: 'Rooftop Unit Setup', category: 'Installations', description: 'Commercial grade cooling solutions for large offices.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6ldlMufzRaujjOXa6d7cSgBvOPNobwYUUX5LEj_W3Dt4ubtKeFFgeZZRAcNC61sjta_eN-rQFDosc_Tg7HmV_n8EJmjV_wxI0DpAIVIIy1LNwFTVQquNqdH4or9GFpNFMMVCbg4TH9qY3TgVsyl11_owFQ9p_8KhEwC5GjHSN4B5c4pJB4Zqr744w5bsOQizfZswEyuU2g_cTj2ZpBtkM-f4UVRNMigRrUdkJgJL6bWK_ysQw5EOgOOtx6LX4Ls8hsyo7XARPZT6H' },
    { id: 7, title: 'Collaborative Care', category: 'Our Team', description: 'Safety and communication are our top priorities.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3iKoJFUp2XfjAAMKA6XAtt8x2hw531QBsPPPk6WyLYJRSBVxvNqEMB-Pq67NfFOZK_jrOpeXbnlt3mDMrTZnAPOaA5i9-1SwMGEsP6fwuZzrzTtECxQtlGV2T6igpKCHOvFZ5QaYTktjC5_0eqFuCzZmoqeTZvTPUEsSTLoq6nX6niJdhbTQRhmV88b74tJdGULwrRRDdNgyhHuiGjPgJeZNQMV2SwlV3jdMQa2wqfyavyTLxVHKgF8MglEP_VSc5mRwQ-tyI5WhC' },
    { id: 8, title: 'Professional Appearance', category: 'Fleet', description: 'Look for the blue van for guaranteed expert service.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBC_QqQqU6kG24spCt84xaZITaVzfQaqQ593jVrdf5VEFVKXNG98EBZQnvATqDMgdkv9QZxlbRkCkjjoS-HgBh27iWd2Dw_n-kPac-xb5pTppFOpfY3a4JiqYFTEy13wk_OgcNMpn3L07J5i8DFm6Y6L1mJgB1u893c7kFbWbctD4QZycilpzQMoYlHVu3mssa692684kDbY8W6izqi4PzmRbegCsgDyGM7qsgkJ2KTphci_g8kQrg7_l6j9Zfl_1jf1v9irdkc393' }
  ];

  const categories = ['All', 'Installations', 'Maintenance', 'Our Team', 'Fleet'];

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="animate-in fade-in zoom-in-95 duration-500">
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Our Work in Action
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Explore our portfolio of professional AC installations, complex repairs, and our dedicated team ensuring your comfort year-round.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-500">View project types:</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-all border ${
                filter === cat 
                  ? 'bg-primary text-white border-primary shadow-md' 
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 transition-all hover:shadow-2xl hover:shadow-primary/10 aspect-square">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                style={{ backgroundImage: `url('${item.image}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="inline-block w-fit rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500">No projects found in this category.</p>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button className="flex items-center gap-2 rounded-lg bg-slate-200 dark:bg-slate-800 px-8 py-3 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 transition-all">
            <span className="material-symbols-outlined">refresh</span>
            Load More Projects
          </button>
        </div>
      </section>

      <section className="bg-primary/5 dark:bg-primary/10 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Need a Professional Repair?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-400">
            Our technicians are ready to restore your comfort. Contact us today for a free quote or same-day emergency service.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#contact" className="min-w-[180px] rounded-lg bg-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/30 hover:bg-primary/90 hover:-translate-y-1 transition-all">
              Get a Quote
            </a>
            <a href="tel:5551234567" className="min-w-[180px] flex items-center justify-center gap-2 rounded-lg bg-white dark:bg-slate-800 px-8 py-4 text-base font-bold text-slate-900 dark:text-white shadow-lg hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700">
              <span className="material-symbols-outlined text-primary">phone_in_talk</span>
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
