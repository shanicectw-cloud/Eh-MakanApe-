/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, Heart, Wallet, Smile, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FOOD_ITEMS, MOODS, BUDGETS, FOOD_TYPES, ALLERGENS, FoodItem } from './constants';

type Step = 'home' | 'preferences' | 'mood' | 'budget' | 'type' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('home');
  const [selections, setSelections] = useState({
    mood: '',
    budget: '',
    type: '',
    location: '',
    allergens: [] as string[],
  });
  const [result, setResult] = useState<FoodItem | null>(null);

  const handleSelect = (category: 'mood' | 'budget' | 'type', value: string) => {
    setSelections((prev) => ({ ...prev, [category]: value }));
    if (category === 'mood') setStep('budget');
    if (category === 'budget') setStep('type');
    if (category === 'type') pickFood(value);
  };

  const toggleAllergen = (id: string) => {
    setSelections(prev => ({
      ...prev,
      allergens: prev.allergens.includes(id) 
        ? prev.allergens.filter(a => a !== id)
        : [...prev.allergens, id]
    }));
  };

  const pickFood = (lastType: string) => {
    const finalSelections = { ...selections, type: lastType };
    
    // Filter logic
    let filtered = FOOD_ITEMS.filter(item => {
      // Exclude allergens
      const hasAllergen = item.allergens.some(a => finalSelections.allergens.includes(a));
      if (hasAllergen) return false;

      const moodMatch = item.moods.includes(finalSelections.mood);
      const budgetMatch = item.budgets.includes(finalSelections.budget);
      const typeMatch = item.types.includes(finalSelections.type);
      return moodMatch || budgetMatch || typeMatch;
    });

    if (filtered.length === 0) {
      // Fallback: just exclude allergens
      filtered = FOOD_ITEMS.filter(item => !item.allergens.some(a => finalSelections.allergens.includes(a)));
    }
    
    if (filtered.length === 0) filtered = FOOD_ITEMS;
    
    const randomItem = filtered[Math.floor(Math.random() * filtered.length)];
    setResult(randomItem);
    setStep('result');
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#A855F7', '#D8B4FE', '#F3E8FF']
    });
  };

  const reset = () => {
    setStep('home');
    setSelections({ mood: '', budget: '', type: '', location: '', allergens: [] });
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 font-sans text-slate-800 selection:bg-purple-200">
      <div className="max-w-md mx-auto px-6 py-12 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block p-3 bg-purple-600 rounded-2xl shadow-lg shadow-purple-200 mb-4"
          >
            <Utensils className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h1 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            Eh! <span className="text-purple-600">MakanApe?</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 mt-2 text-sm"
          >
            Too tired to decide? Let us choose for you! ✨
          </motion.p>
        </header>

        <main className="flex-grow flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* Home Step */}
            {step === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center space-y-8"
              >
                <div className="relative">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-48 h-48 mx-auto bg-purple-100 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-xl"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop" 
                      alt="Burger"
                      className="w-full h-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg">
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="Where are you? (e.g. Taiping)"
                      value={selections.location}
                      onChange={(e) => setSelections(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full p-4 pl-12 bg-white border-2 border-purple-100 rounded-2xl focus:border-purple-400 focus:outline-none transition-all shadow-sm text-sm"
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400">
                      <ChevronRight className="w-5 h-5 rotate-90" />
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setStep('preferences')}
                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-2xl shadow-xl shadow-purple-200 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                  >
                    Start Deciding
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Preferences Step (Allergens) */}
            {step === 'preferences' && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    <h2 className="text-xl font-bold">Any Allergies?</h2>
                  </div>
                  <button onClick={() => setStep('home')} className="text-xs font-bold text-purple-400 hover:text-purple-600">BACK</button>
                </div>
                <p className="text-slate-500 text-sm">We'll help you avoid these ingredients!</p>
                <div className="grid grid-cols-2 gap-3">
                  {ALLERGENS.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => toggleAllergen(a.id)}
                      className={`p-4 rounded-2xl border-2 transition-all active:scale-95 text-left flex items-center gap-3 ${
                        selections.allergens.includes(a.id) 
                          ? 'border-purple-500 bg-purple-50 text-purple-700' 
                          : 'border-slate-100 bg-white text-slate-600'
                      }`}
                    >
                      <span className="text-xl">{a.label.split(' ')[0]}</span>
                      <span className="font-medium text-sm">{a.label.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setStep('mood')}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-2xl shadow-xl shadow-purple-200 transition-all active:scale-95 mt-4"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Mood Step */}
            {step === 'mood' && (
              <motion.div
                key="mood"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Smile className="w-5 h-5 text-purple-500" />
                    <h2 className="text-xl font-bold">How are you feeling?</h2>
                  </div>
                  <button onClick={() => setStep('preferences')} className="text-xs font-bold text-purple-400 hover:text-purple-600">BACK</button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {MOODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => handleSelect('mood', m.id)}
                      className={`p-6 rounded-3xl border-2 border-transparent hover:border-purple-200 transition-all active:scale-95 text-center space-y-2 ${m.color} shadow-sm`}
                    >
                      <span className="text-3xl block">{m.label.split(' ')[0]}</span>
                      <span className="font-medium text-sm">{m.label.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Budget Step */}
            {step === 'budget' && (
              <motion.div
                key="budget"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-purple-500" />
                    <h2 className="text-xl font-bold">What's your budget?</h2>
                  </div>
                  <button onClick={() => setStep('mood')} className="text-xs font-bold text-purple-400 hover:text-purple-600">BACK</button>
                </div>
                <div className="space-y-4">
                  {BUDGETS.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => handleSelect('budget', b.id)}
                      className={`w-full p-5 rounded-2xl border-2 border-transparent hover:border-purple-200 transition-all active:scale-[0.98] text-left flex items-center justify-between ${b.color} shadow-sm`}
                    >
                      <span className="font-bold text-lg">{b.label}</span>
                      <ChevronRight className="w-5 h-5 opacity-50" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Food Type Step */}
            {step === 'type' && (
              <motion.div
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-purple-500" />
                    <h2 className="text-xl font-bold">Craving for...</h2>
                  </div>
                  <button onClick={() => setStep('budget')} className="text-xs font-bold text-purple-400 hover:text-purple-600">BACK</button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {FOOD_TYPES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleSelect('type', t.id)}
                      className={`w-full p-5 rounded-2xl border-2 border-transparent hover:border-purple-200 transition-all active:scale-[0.98] text-left flex items-center justify-between ${t.color} shadow-sm`}
                    >
                      <span className="font-bold">{t.label}</span>
                      <ChevronRight className="w-5 h-5 opacity-50" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Result Step */}
            {step === 'result' && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 pb-12"
              >
                <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-purple-100 border border-purple-50">
                  <div className="h-64 relative">
                    <img 
                      src={result.image} 
                      alt={result.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8">
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-1">{result.name}</h2>
                        <div className="flex items-center gap-2 text-purple-200 text-sm font-medium">
                          <ChevronRight className="w-4 h-4 rotate-90" />
                          {selections.location || 'Nearby'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-purple-500 uppercase tracking-widest">Description</h3>
                      <p className="text-slate-600 leading-relaxed">
                        {result.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Price Range</h4>
                        <p className="font-bold text-slate-700">{result.typicalPrice}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Allergens</h4>
                        <p className="text-xs font-medium text-slate-600">
                          {result.allergens.length > 0 
                            ? result.allergens.map(a => ALLERGENS.find(al => al.id === a)?.label.split(' ')[0]).join(', ')
                            : 'None'}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 bg-purple-50 rounded-2xl border border-purple-100 relative overflow-hidden">
                      <div className="relative z-10">
                        <h4 className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Fun Fact
                        </h4>
                        <p className="text-sm italic text-purple-700 leading-snug">
                          "{result.funFact}"
                        </p>
                      </div>
                      <Sparkles className="absolute -right-2 -bottom-2 w-12 h-12 text-purple-100 rotate-12" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => window.open(`https://www.google.com/maps/search/${result.name}+in+${selections.location || 'my+area'}`, '_blank')}
                    className="py-4 bg-purple-600 text-white font-bold rounded-2xl shadow-lg shadow-purple-100 hover:bg-purple-700 transition-all active:scale-95"
                  >
                    Find in {selections.location || 'Nearby'}
                  </button>
                  <button
                    onClick={reset}
                    className="py-4 bg-white text-purple-600 border-2 border-purple-100 font-bold rounded-2xl shadow-sm hover:bg-purple-50 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Try Again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 text-center">
          <p className="text-slate-400 text-xs">
            Made with 💜 for hungry souls
          </p>
        </footer>
      </div>
    </div>
  );
}
