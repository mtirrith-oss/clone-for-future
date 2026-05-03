/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import AccountOpeningForm from './components/AccountOpeningForm';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-bnpp-bg-white flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <Stats />
        
        <div id="services">
           <Features />
        </div>

        {/* Account Opening Section */}
        <section id="ouvrir-un-compte" className="py-24 bg-bnpp-bg-gray">
          <div className="bnpp-container">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-bnpp-text-primary mb-4"
              >
                Ouvrez votre compte en 3 étapes
              </motion.h2>
              <p className="text-bnpp-text-secondary">
                Une démarche 100% en ligne, sécurisée et rapide.
              </p>
            </div>
            <AccountOpeningForm />
          </div>
        </section>

        <Testimonials />
        
        <CTABanner />
      </main>

      <Footer />
      
      {/* Scroll to Top Button (Hidden by default, simple implementation) */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-bnpp-green-primary text-white p-3 rounded-full shadow-lg hover:bg-bnpp-green-dark transition-all z-40 opacity-0 lg:opacity-100 translate-y-20 lg:translate-y-0"
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
      </button>
    </div>
  );
}
