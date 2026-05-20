import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Bot, Zap, MessageSquare, Play, Sparkles } from 'lucide-react';

const AVATARS = [
  {
    name: 'Sophie',
    role: 'Financial Service Agent',
    accent: '#ff6200',
    sampleLine: 'Hello! I am Sophie. I automate client data onboarding and answer routine portfolio questions in milliseconds.'
  },
  {
    name: 'Anne',
    role: 'Skill Training Companion',
    accent: '#3b82f6',
    sampleLine: 'Bonjour! You can call me Anne. I guide interactive compliance modules and tutor team leads across 70+ languages.'
  },
  {
    name: 'Gabriel',
    role: 'Lead Generation Expert',
    accent: '#10b981',
    sampleLine: 'Hi there! Gabriel here. I qualify inbound web traffic, sync CRM pipelines, and schedule sales calls around the clock.'
  }
];

function AvatarVisualizer({ name, accent, isAnimating }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl overflow-hidden">
      {/* Dynamic Grid Background inside viewport */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
      
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Infinite rotating halo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dashed opacity-40"
          style={{ borderColor: accent }}
        />
        
        {/* Breathing secondary halo */}
        <motion.div
          animate={{ scale: isAnimating ? [1, 1.15, 1] : [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-40 h-40 rounded-full border border-double opacity-25"
          style={{ borderColor: accent }}
        />

        {/* Central interactive UI Core representing digital consciousness */}
        <motion.div
          animate={{ 
            scale: isAnimating ? [1, 1.08, 0.95, 1.06, 1] : 1,
            borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "70% 30% 52% 48% / 60% 40% 60% 40%", "42% 58% 70% 30% / 45% 45% 55% 55%"]
          }}
          transition={{ 
            duration: isAnimating ? 2.5 : 5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="w-32 h-32 flex flex-col items-center justify-center shadow-lg relative"
          style={{ 
            background: `radial-gradient(circle, ${accent}aa 0%, ${accent}15 100%)`,
            border: `2px solid ${accent}`
          }}
        >
          {/* Glowing central matrix sensor */}
          <motion.div
            animate={{ opacity: isAnimating ? [0.4, 1, 0.4] : [0.6, 0.9, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg shadow-white/40"
          >
            <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: accent }} />
          </motion.div>

          {/* Audio voice node vectors inside bubble */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
            {[...Array(5)].map((_, idx) => (
              <motion.div
                key={idx}
                animate={{ scaleY: isAnimating ? [1, 2.6, 0.7, 1.9, 1] : [1, 1.4, 1] }}
                transition={{ duration: 0.4 + idx * 0.12, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3.5 rounded-full bg-white opacity-95"
              />
            ))}
          </div>
        </motion.div>

        {/* Custom orbiting satellites unique to Sophie */}
        {name === 'Sophie' && (
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute w-full h-full flex items-center justify-between pointer-events-none"
          >
            <div className="w-4.5 h-4.5 rounded-full bg-[#ff6200] border-2 border-white shadow-md shadow-[#ff6200]/25" />
            <div className="w-4.5 h-4.5 rounded-full bg-[#ff6200] border-2 border-white shadow-md shadow-[#ff6200]/25" />
          </motion.div>
        )}

        {/* Custom modern visual card shape unique to Anne */}
        {name === 'Anne' && (
          <motion.div
            animate={{ scale: [0.92, 1.08, 0.92], rotate: 15 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-2 border border-blue-500/30 rounded-3xl"
          />
        )}

        {/* Custom target crosshair grid unique to Gabriel */}
        {name === 'Gabriel' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg className="w-full h-full opacity-45" viewBox="0 0 100 100">
              <line x1="15" y1="50" x2="85" y2="50" stroke="#10b981" strokeWidth="0.75" strokeDasharray="3,3" />
              <line x1="50" y1="15" x2="50" y2="85" stroke="#10b981" strokeWidth="0.75" strokeDasharray="3,3" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero({ setActiveSection }) {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [typedMessage, setTypedMessage] = useState('');

  const stats = [
    { value: '80%', desc: 'of routine queries automated', citation: 'McKinsey, 2024' },
    { value: '3x', desc: 'average ROI for clients', citation: 'Gartner, 2024' },
    { value: '<4 weeks', desc: 'average deployment time', citation: 'Lexry System Standard' },
    { value: '24/7', desc: 'always-on availability', citation: 'Autonomous Operation' }
  ];

  const handleTestSynthesis = () => {
    setIsSynthesizing(true);
    setTypedMessage('');
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < selectedAvatar.sampleLine.length) {
        setTypedMessage((prev) => prev + selectedAvatar.sampleLine.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsSynthesizing(false), 2000);
      }
    }, 25);
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 bg-gradient-to-b from-[#f8f9fa] to-white overflow-hidden flex flex-col justify-center">
      
      {/* Immersive Background Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#ff6200]/4 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/4 blur-[150px] -z-10 pointer-events-none" />

      {/* Grid Pattern Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] -z-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Headline and copy-pasted exact Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200/80 mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#ff6200]" />
            <span className="font-mono text-xs text-gray-700 font-semibold uppercase tracking-wider">
              CARA-3 Generative Voice-Video Engine
            </span>
          </motion.div>

          <h1 className="font-sans text-5xl md:text-6.5xl font-extrabold tracking-tight text-gray-900 leading-[1.08] mb-8">
            Create interactive <br />
            <span className="bg-gradient-to-r from-[#ff6200] via-[#ff8133] to-[#3b82f6] bg-clip-text text-transparent">
              avatars for your business
            </span>
          </h1>

          <p className="font-sans text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-[620px] mb-10">
            Build human-grade digital interfaces that speak, listen, and resolve customer queries autonomously. Tailored to your exact business specifications, running 24/7.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-16 w-full">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSection('admin')}
              className="flex items-center justify-center gap-2.5 px-8 py-4.5 rounded-2xl bg-gradient-to-r from-[#ff6200] to-[#ff8133] text-white font-sans text-base font-semibold shadow-xl shadow-[#ff6200]/15 hover:shadow-[#ff6200]/25 transition-all text-center"
            >
              Sign In Now <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSection('services')}
              className="flex items-center justify-center gap-2 px-8 py-4.5 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 font-sans text-base font-semibold border border-gray-200 shadow-sm transition-all text-center"
            >
              See Agent Types
            </motion.button>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full pt-10 border-t border-gray-200/60">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex flex-col items-start"
              >
                <span className="font-mono text-3xl font-bold tracking-tight text-gray-900 mb-1.5 bg-gradient-to-tr from-[#ff6200] to-gray-500 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="font-sans text-xs text-gray-600 font-semibold leading-relaxed max-w-[130px] mb-1">
                  {stat.desc}
                </span>
                <span className="font-mono text-[9px] text-[#ff6200] uppercase tracking-wider font-bold">
                  {stat.citation}
                </span>
              </motion.div>
            ))}
          </div>

        </motion.div>

        {/* Right Side: Interactive Live Custom Avatar previewer and audio logic */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* Avatar Rendering Viewport */}
          <div className="relative rounded-3xl bg-white border border-gray-200 p-4 shadow-xl overflow-hidden glow-box">
            
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-gray-50">
              
              {/* Render our interactive self-contained SVG Visualizer instead of external image */}
              <AvatarVisualizer 
                name={selectedAvatar.name} 
                accent={selectedAvatar.accent} 
                isAnimating={isSynthesizing} 
              />

              {/* Status Ribbon */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
                <span className="font-mono text-[10px] text-gray-700 font-bold uppercase tracking-wider">
                  Live Preview: {selectedAvatar.name}
                </span>
              </div>

              {/* Bot Agent Category Description */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#ff6200]/20 shadow-sm">
                <span className="font-sans text-[10px] text-[#ff6200] font-semibold">
                  {selectedAvatar.role}
                </span>
              </div>

              {/* Central Trigger Action Button */}
              {!isSynthesizing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 z-10">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleTestSynthesis}
                    className="w-14 h-14 rounded-full bg-[#ff6200] text-white flex items-center justify-center shadow-lg shadow-[#ff6200]/20 cursor-pointer hover:bg-[#ff8133] transition-colors"
                  >
                    <Play className="w-5 h-5 fill-white text-white translate-x-0.5" />
                  </motion.button>
                </div>
              )}

              {/* Voice Soundwaves simulation during active speech */}
              {isSynthesizing && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0.5 px-3 py-1.5 rounded-full bg-white/95 border border-gray-200 shadow-md backdrop-blur-lg">
                  <span className="font-sans text-[10px] text-gray-700 font-semibold mr-1.5 font-mono">Synthesizing:</span>
                  {[...Array(6)].map((_, i) => (
                    <motion.span 
                      key={i}
                      animate={{ height: [8, 16, 8] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1 rounded-full bg-[#ff6200]"
                      style={{ height: '8px' }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Synthesized Text Output display box */}
            <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-100 min-h-[90px] flex flex-col justify-start">
              <span className="font-sans text-[11px] text-[#ff6200] font-bold uppercase tracking-widest text-left mb-1">
                Real-Time Voice Response
              </span>
              <p className="font-sans text-sm text-gray-700 text-left font-medium leading-relaxed">
                {typedMessage || (isSynthesizing ? 'Generating audio content stream...' : `Click "Play" to synthesize real-time voice response from ${selectedAvatar.name}.`)}
              </p>
            </div>
          </div>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-3 gap-3 w-full">
            {AVATARS.map((avatar) => (
              <button
                key={avatar.name}
                onClick={() => {
                  setSelectedAvatar(avatar);
                  setTypedMessage('');
                  setIsSynthesizing(false);
                }}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-300 border ${
                  selectedAvatar.name === avatar.name 
                    ? `bg-[#ff6200]/5 border-[#ff6200] shadow-sm` 
                    : 'bg-white hover:bg-gray-50 border-gray-200 shadow-sm'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white`} style={{ backgroundColor: avatar.accent }}>
                  <Bot className="w-4 h-4" />
                </div>
                <span className="font-sans text-xs text-gray-900 font-bold">
                  {avatar.name}
                </span>
                <span className="font-mono text-[9px] text-[#ff6200] font-semibold uppercase tracking-wider">
                  {avatar.name === 'Sophie' ? 'CARA-3' : 'CARA-Lite'}
                </span>
              </button>
            ))}
          </div>

        </motion.div>
      </div>

    </section>
  );
}
