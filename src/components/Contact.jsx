import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarCheck, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    description: '',
    agree: false
  });
  
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 6 interactive simulated booking slots (Monday - Friday)
  const slots = [
    { id: 'mon-10', day: 'Mon, Jun 8', time: '10:00 AM EST' },
    { id: 'tue-14', day: 'Tue, Jun 9', time: '02:00 PM EST' },
    { id: 'wed-11', day: 'Wed, Jun 10', time: '11:00 AM EST' },
    { id: 'wed-16', day: 'Wed, Jun 10', time: '04:00 PM EST' },
    { id: 'thu-15', day: 'Thu, Jun 11', time: '03:00 PM EST' },
    { id: 'fri-09', day: 'Fri, Jun 12', time: '09:00 AM EST' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!formData.name || !formData.email) {
      setErrorMsg('Name and Email are required.');
      return;
    }
    
    if (!formData.agree) {
      setErrorMsg('You must agree to the data processing policy.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          description: formData.description,
          slot: selectedSlot ? `${selectedSlot.day} @ ${selectedSlot.time}` : ''
        })
      });

      const resData = await response.json();

      if (response.ok) {
        setSuccess(true);
        // Clear state
        setFormData({ name: '', email: '', company: '', description: '', agree: false });
        setSelectedSlot(null);
      } else {
        setErrorMsg(resData.error || 'Server error, could not save submission.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setErrorMsg('Network error, please verify server is live.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white border-t border-gray-200/60 relative">
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-[#ff6200]/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Primary Page heading */}
        <div className="flex flex-col items-center text-center mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-[#ff6200] font-bold uppercase tracking-widest mb-3">
            Discovery Session
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            Book a free discovery call
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-650 font-normal leading-relaxed">
            Tell us about your challenge. We'll analyze your use-case and respond within 24 hours with a custom AI agent implementation proposal.
          </p>
        </div>

        {/* Layout grid containing slot booking & submission form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Calendar Slot Picker */}
          <div className="lg:col-span-5 p-6 md:p-8 rounded-3xl bg-gray-50 border border-gray-200 shadow-sm justify-start text-left flex flex-col h-full">
            <div className="flex items-center gap-2.5 mb-6 text-gray-900">
              <CalendarCheck className="w-5 h-5 text-[#ff6200]" />
              <span className="font-sans text-base font-bold text-gray-900">Select Consultation Time</span>
            </div>
            
            <p className="font-sans text-xs md:text-sm text-gray-600 font-medium mb-6 leading-relaxed">
              Pick an available slot to coordinate your automated booking session. Slot will be attached to form details:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {slots.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSlot(selectedSlot?.id === s.id ? null : s)}
                  className={`p-3.5 rounded-xl border text-left transition-all duration-300 shadow-sm cursor-pointer ${
                    selectedSlot?.id === s.id
                      ? 'bg-[#ff6200]/10 border-[#ff6200]'
                      : 'bg-white hover:bg-gray-100 border-gray-200'
                  }`}
                >
                  <p className={`font-sans text-xs font-bold ${selectedSlot?.id === s.id ? 'text-gray-950' : 'text-gray-700'}`}>{s.day}</p>
                  <p className="font-mono text-[10px] text-[#ff6200] font-bold mt-1">{s.time}</p>
                </button>
              ))}
            </div>

            {selectedSlot ? (
              <div className="mt-auto p-4 rounded-xl bg-gradient-to-r from-[#ff6200]/5 to-[#ff8133]/5 border border-[#ff6200]/30 shadow-sm">
                <p className="font-sans text-xs text-gray-500 font-semibold">Selected session:</p>
                <p className="font-sans text-sm text-gray-950 font-bold mt-1">
                  {selectedSlot.day} @ {selectedSlot.time}
                </p>
              </div>
            ) : (
              <div className="mt-auto p-4 rounded-xl bg-white border border-gray-200 text-gray-500 font-sans text-xs shadow-sm font-medium">
                Optional: Choose a slot above to book a synchronized live demo, or skip to submit a direct inquiry.
              </div>
            )}
          </div>

          {/* Form wrapper */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-gray-50 border border-gray-200/80 shadow-sm h-full">
            
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-[#10b981] mb-6" />
                <h3 className="font-sans text-2xl font-bold text-gray-900 mb-2">Message Sent Successfully!</h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed max-w-[420px] font-medium">
                  Thank you for starting your project brief with Lexry. Our lead engineers will coordinate your system requirements and sync within 24 hours.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-8 px-6 py-2.5 rounded-xl bg-white hover:bg-gray-100 text-gray-850 font-sans text-xs font-bold border border-gray-200 shadow-sm cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                
                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-200 text-red-600 text-xs font-semibold flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <label className="font-sans text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full px-5 py-4 rounded-xl bg-white border border-gray-250 focus:border-[#ff6200] focus:bg-white text-gray-900 font-sans text-sm outline-none transition-all placeholder-gray-400 shadow-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 flex-1">
                    <label className="font-sans text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                      Business Email
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@company.com"
                      className="w-full px-5 py-4 rounded-xl bg-white border border-gray-250 focus:border-[#ff6200] focus:bg-white text-gray-900 font-sans text-sm outline-none transition-all placeholder-gray-400 shadow-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your company"
                    className="w-full px-5 py-4 rounded-xl bg-white border border-gray-250 focus:border-[#ff6200] focus:bg-white text-gray-900 font-sans text-sm outline-none transition-all placeholder-gray-400 shadow-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-bold text-gray-500 uppercase tracking-wider pl-1">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="What workflows / channels would you like to automate? e.g. Customer support on WhatsApp, Lead qualified scheduling..."
                    className="w-full px-5 py-4 rounded-xl bg-white border border-gray-250 focus:border-[#ff6200] focus:bg-white text-gray-900 font-sans text-sm outline-none transition-all placeholder-gray-400 shadow-sm resize-none"
                  />
                </div>

                {/* Consent checkbox with exact replaced Orizn references */}
                <div className="flex items-start gap-3 py-2 select-none">
                  <input
                    type="checkbox"
                    name="agree"
                    id="checkbox-agree"
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-gray-250 bg-white text-[#ff6200] focus:ring-[#ff6200] mt-1 shrink-0 cursor-pointer shadow-sm"
                  />
                  <label htmlFor="checkbox-agree" className="font-sans text-xs text-gray-500 leading-normal cursor-pointer select-none font-bold">
                    I agree that my data will be processed to respond to my request. Read our <span className="text-[#ff6200] hover:underline">Privacy Policies</span>.
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-[#ff6200] to-[#ff8133] hover:brightness-105 active:brightness-95 text-white font-sans text-base font-bold transition-all shadow-lg shadow-[#ff6200]/10 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? 'Sending Request...' : 'Send My Request'} <Send className="w-4 h-4" />
                </motion.button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
