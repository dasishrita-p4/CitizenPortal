import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TIPS = [
  "Keep your mobile number and email updated for OTP and alerts.",
  "Use strong passwords and never share OTPs with anyone.",
  "Prefer official portal links; verify the padlock (HTTPS) in the browser.",
  "Always log out from public computers after using citizen services.",
];

export function HomeTipsFeedbackRow() {
  const [currentTip, setCurrentTip] = useState(0);
  const [feedbackState, setFeedbackState] = useState<"idle" | "form" | "submitted">("idle");
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % TIPS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 bg-slate-50 px-4 pb-16 pt-8 sm:px-6" aria-label="Tips and feedback">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        {/* Tips Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-amber-200 bg-white p-6 shadow-lg shadow-amber-900/5 transition duration-300 hover:shadow-xl hover:shadow-amber-900/10"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-100/60 blur-3xl" />
          <div className="flex items-center gap-3 text-amber-600">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 shadow-inner">
              <i className="bi bi-lightbulb-fill text-2xl" aria-hidden="true" />
            </span>
            <h3 className="font-sans text-xl font-extrabold text-slate-800">Tip of the Day</h3>
          </div>
          
          <div className="mt-6 min-h-[4rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentTip}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="font-sans text-sm font-semibold leading-relaxed text-slate-600"
              >
                {TIPS[currentTip]}
              </motion.p>
            </AnimatePresence>
          </div>
          
          <div className="mt-5 flex gap-1.5">
            {TIPS.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === currentTip ? "w-8 bg-amber-500" : "w-2 bg-amber-200"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Feedback Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-sky-200 bg-white p-6 shadow-lg shadow-sky-900/5 transition duration-300 hover:shadow-xl hover:shadow-sky-900/10"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-100/60 blur-3xl" />
          
          <AnimatePresence mode="wait">
            {feedbackState === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-portal-600">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 shadow-inner">
                      <i className="bi bi-chat-quote-fill text-2xl" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-xl font-extrabold text-slate-800">We Value Your Feedback</h3>
                  </div>
                  <p className="mt-4 font-sans text-sm font-medium text-slate-600">
                    Help us improve our digital services. How would you rate your experience on the portal today?
                  </p>
                </div>
                <button
                  onClick={() => setFeedbackState("form")}
                  className="mt-6 w-max rounded-full bg-gradient-to-r from-sky-500 to-portal-600 px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:scale-105 hover:shadow-lg"
                >
                  Give Feedback <i className="bi bi-arrow-right ml-1" />
                </button>
              </motion.div>
            )}

            {feedbackState === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex h-full flex-col"
              >
                <h3 className="font-sans text-base font-bold text-slate-800">Rate your experience</h3>
                <div className="mt-2 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className={`text-3xl transition hover:scale-110 ${
                        rating >= star ? "text-amber-400 drop-shadow-sm" : "text-slate-200"
                      }`}
                    >
                      <i className={`bi ${rating >= star ? "bi-star-fill" : "bi-star"}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  placeholder="Tell us more about your experience..."
                  className="mt-4 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm font-medium outline-none transition focus:border-portal-400 focus:bg-white focus:ring-4 focus:ring-portal-100"
                  rows={2}
                />
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => setFeedbackState("submitted")}
                    disabled={!rating}
                    className="rounded-full bg-portal-600 px-6 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-portal-700 disabled:opacity-50"
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => { setFeedbackState("idle"); setRating(0); }}
                    className="rounded-full px-6 py-2 text-sm font-bold text-slate-500 transition hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {feedbackState === "submitted" && (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-inner"
                >
                  <i className="bi bi-check-lg text-4xl" />
                </motion.div>
                <h3 className="font-sans text-xl font-extrabold text-slate-800">Thank You!</h3>
                <p className="mt-2 text-sm font-medium text-slate-600">Your feedback has been successfully submitted and will help us serve you better.</p>
                <button
                  onClick={() => { setFeedbackState("idle"); setRating(0); }}
                  className="mt-6 text-sm font-bold text-portal-600 transition hover:text-portal-800 hover:underline"
                >
                  Submit another response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
