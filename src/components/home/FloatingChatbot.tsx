import { motion } from "framer-motion";

export function FloatingChatbot() {
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-[1050] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-portal-600 text-white shadow-[0_4px_24px_rgba(7,96,201,0.4)]"
      aria-label="Open Chatbot"
    >
      <i className="bi bi-robot text-2xl drop-shadow-sm" aria-hidden="true" />
    </motion.button>
  );
}
