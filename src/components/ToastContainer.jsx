import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function ToastContainer() {
  const { toasts } = useApp()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--text)] px-4 py-2.5 text-xs font-medium text-[var(--bg)] shadow-[var(--shadow-md)]"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
