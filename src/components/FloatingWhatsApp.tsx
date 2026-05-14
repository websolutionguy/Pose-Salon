import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO } from '@/src/constants';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-brand-dark/5 flex items-center gap-3 pointer-events-auto"
        >
          <div className="relative">
            <div className="w-2 h-2 bg-green-500 rounded-full absolute -top-0.5 -right-0.5 border border-white pulse"></div>
            <p className="text-xs font-bold text-brand-dark/80 whitespace-nowrap">Online Now</p>
          </div>
          <p className="text-[10px] text-brand-dark/40 font-medium">Chat with us</p>
        </motion.div>
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20 border-4 border-white pointer-events-auto"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </motion.a>
    </div>
  );
}
