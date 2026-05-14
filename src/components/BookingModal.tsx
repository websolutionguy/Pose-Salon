import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, CheckCircle2, ChevronRight, ChevronLeft, Send, Sparkles } from 'lucide-react';
import { SERVICES, CONTACT_INFO } from '@/src/constants';
import { cn } from '@/src/lib/utils';

type Step = 'service' | 'datetime' | 'consultation' | 'confirmation';

interface BookingData {
  serviceId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  consultation: {
    hairType?: string;
    desiredStyle?: string;
    skinConcerns?: string;
    eventType?: string;
  };
}

export default function BookingModal({ isOpen, onClose, initialServiceId }: { isOpen: boolean, onClose: () => void, initialServiceId?: string }) {
  const [step, setStep] = useState<Step>('service');
  const [data, setData] = useState<BookingData>({
    serviceId: initialServiceId || '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    consultation: {}
  });

  const selectedService = SERVICES.find(s => s.id === data.serviceId);

  const handleNext = () => {
    if (step === 'service') setStep('datetime');
    else if (step === 'datetime') setStep('consultation');
    else if (step === 'consultation') setStep('confirmation');
  };

  const handleBack = () => {
    if (step === 'datetime') setStep('service');
    else if (step === 'consultation') setStep('datetime');
  };

  // Generate some times
  const times = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM"];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            {/* Sidebar / Info */}
            <div className="md:w-1/3 bg-brand-secondary p-8 text-white flex flex-col">
              <div className="mb-12">
                <h2 className="text-2xl font-serif font-bold mb-2">Book Your Visit</h2>
                <p className="text-white/60 text-sm">Follow the steps to secure your luxury experience at Pose Salon.</p>
              </div>

              <div className="space-y-6 flex-grow">
                {[
                  { label: 'Select Service', active: step === 'service', done: ['datetime', 'consultation', 'confirmation'].includes(step) },
                  { label: 'Date & Time', active: step === 'datetime', done: ['consultation', 'confirmation'].includes(step) },
                  { label: 'Consultation', active: step === 'consultation', done: ['confirmation'].includes(step) },
                  { label: 'Enjoy', active: step === 'confirmation', done: false },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-colors",
                      s.active ? "bg-white text-brand-secondary border-white" : s.done ? "bg-green-400 border-green-400 text-white" : "border-white/20 text-white/40"
                    )}>
                      {s.done ? <CheckCircle2 className="w-3 h-3" /> : i + 1}
                    </div>
                    <span className={cn("text-xs font-bold tracking-widest uppercase", s.active ? "text-white" : "text-white/40")}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/10 mt-auto">
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Need Help?</p>
                <p className="text-sm font-bold">{CONTACT_INFO.phone}</p>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:w-2/3 p-8 flex flex-col max-h-[80vh] overflow-y-auto relative">
              <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-brand-bg rounded-full transition-colors">
                <X className="w-5 h-5 text-brand-dark/40" />
              </button>

              <div className="mt-4 flex-grow">
                {step === 'service' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-xl font-serif font-bold mb-6">Choose a Signature Service</h3>
                    <div className="space-y-3">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setData({ ...data, serviceId: s.id })}
                          className={cn(
                            "w-full p-4 rounded-2xl border text-left transition-all group flex items-center justify-between",
                            data.serviceId === s.id ? "bg-brand-secondary/5 border-brand-secondary ring-1 ring-brand-secondary" : "bg-white border-brand-dark/5 hover:border-brand-secondary/30"
                          )}
                        >
                          <div>
                            <p className="font-bold text-brand-dark">{s.title}</p>
                            <p className="text-xs text-brand-dark/40">${s.price}+ • {s.category}</p>
                          </div>
                          {data.serviceId === s.id && <div className="w-5 h-5 bg-brand-secondary rounded-full flex items-center justify-center text-white"><CheckCircle2 className="w-3 h-3" /></div>}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 'datetime' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-xl font-serif font-bold mb-6">When should we expect you?</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 block mb-3">Preferred Date</label>
                        <input 
                          type="date" 
                          className="w-full p-4 rounded-2xl border border-brand-dark/5 bg-brand-bg/50 outline-none focus:border-brand-secondary transition-colors"
                          onChange={(e) => setData({ ...data, date: e.target.value })}
                          value={data.date}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 block mb-3">Available Times</label>
                        <div className="grid grid-cols-3 gap-3">
                          {times.map((t) => (
                            <button
                              key={t}
                              onClick={() => setData({ ...data, time: t })}
                              className={cn(
                                "p-3 rounded-xl border text-xs font-bold transition-all",
                                data.time === t ? "bg-brand-secondary text-white border-brand-secondary" : "bg-white border-brand-dark/5 hover:border-brand-secondary/30"
                              )}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'consultation' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-brand-secondary" />
                      <h3 className="text-xl font-serif font-bold">Personal Consultation</h3>
                    </div>
                    <p className="text-xs text-brand-dark/60 mb-6">Help our experts prepare for your visit.</p>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          placeholder="Your Name" 
                          className="w-full p-4 rounded-2xl border border-brand-dark/5 bg-brand-bg/50 outline-none focus:border-brand-secondary text-sm"
                          onChange={(e) => setData({ ...data, name: e.target.value })}
                          value={data.name}
                        />
                        <input 
                          placeholder="Phone Number" 
                          className="w-full p-4 rounded-2xl border border-brand-dark/5 bg-brand-bg/50 outline-none focus:border-brand-secondary text-sm"
                          onChange={(e) => setData({ ...data, phone: e.target.value })}
                          value={data.phone}
                        />
                      </div>
                      
                      <div className="space-y-4 p-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
                        {data.serviceId.includes('hair') && (
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Hair Type & Goal</label>
                            <select 
                              className="w-full bg-transparent border-b border-brand-dark/10 py-2 outline-none text-sm"
                              onChange={(e) => setData({ ...data, consultation: { ...data.consultation, hairType: e.target.value } })}
                            >
                              <option value="">Select Hair Type</option>
                              <option value="Straight">Straight</option>
                              <option value="Wavy">Wavy</option>
                              <option value="Curly">Curly</option>
                            </select>
                            <input 
                              placeholder="Desired style or color..." 
                              className="w-full bg-transparent border-b border-brand-dark/10 py-2 outline-none text-sm"
                              onChange={(e) => setData({ ...data, consultation: { ...data.consultation, desiredStyle: e.target.value } })}
                            />
                          </div>
                        )}
                        {data.serviceId.includes('makeup') && (
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Event Type</label>
                            <input 
                              placeholder="e.g. Wedding, Gala, Photoshoot..." 
                              className="w-full bg-transparent border-b border-brand-dark/10 py-2 outline-none text-sm"
                              onChange={(e) => setData({ ...data, consultation: { ...data.consultation, eventType: e.target.value } })}
                            />
                          </div>
                        )}
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-dark/40">Special Requirements</label>
                          <textarea 
                            placeholder="Any allergies or concerns?" 
                            className="w-full bg-transparent border-b border-brand-dark/10 py-2 outline-none text-sm resize-none h-16"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'confirmation' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold mb-4">Request Sent!</h3>
                    <p className="text-brand-dark/60 mb-8 px-6">
                      Thank you, {data.name}! We've received your booking request for <strong>{selectedService?.title}</strong> on <strong>{data.date} at {data.time}</strong>.
                    </p>
                    <div className="space-y-3">
                      <button 
                        onClick={onClose}
                        className="btn-primary w-full"
                      >
                        Great, Thanks!
                      </button>
                      <a 
                        href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi Pose Salon, I just booked ${selectedService?.title} for ${data.date} at ${data.time}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 text-sm font-bold text-[#25D366] hover:underline"
                      >
                        Confirm via WhatsApp
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>

              {step !== 'confirmation' && (
                <div className="flex items-center justify-between pt-8 border-t border-brand-dark/5 mt-8 bg-white">
                  {step !== 'service' ? (
                    <button onClick={handleBack} className="flex items-center gap-2 text-sm font-bold text-brand-dark/40 hover:text-brand-dark transition-colors">
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                  ) : <div />}
                  <button 
                    disabled={
                      (step === 'service' && !data.serviceId) ||
                      (step === 'datetime' && (!data.date || !data.time)) ||
                      (step === 'consultation' && (!data.name || !data.phone))
                    }
                    onClick={handleNext} 
                    className="flex items-center gap-2 btn-primary py-2 px-6 text-sm"
                  >
                    {step === 'consultation' ? 'Submit' : 'Continue'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
