import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ShoppingBag, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    products,
    storeInfo,
    t,
    updateCartQty,
    removeFromCart,
    placeOrder,
  } = useApp()

  const [step, setStep] = useState('bag') // 'bag' | 'checkout' | 'success'
  const [customer, setCustomer] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const detailed = cart
    .map((c) => {
      const product = products.find((p) => p.id === c.productId)
      return product ? { ...product, qty: c.qty } : null
    })
    .filter(Boolean)

  const subtotal = detailed.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = Number(storeInfo.deliveryFee || 0)
  const total = subtotal + shipping

  const close = () => {
    setCartOpen(false)
    setTimeout(() => {
      if (step === 'success') setStep('bag')
    }, 260)
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    if (!customer.trim() || !phone.trim() || !address.trim()) return
    const order = placeOrder({
      customer: customer.trim(),
      phone: phone.trim(),
      address: address.trim(),
    })
    if (order) {
      setCustomer('')
      setPhone('')
      setAddress('')
      setStep('success')
    }
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 290 }}
            className="fixed inset-y-0 right-0 z-50 flex w-[92vw] max-w-[410px] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="font-serif-display text-2xl font-semibold text-[var(--text)]">
                  {t.cart.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {step === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--success)]/15 text-[var(--success)]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif-display text-3xl font-medium text-[var(--text)]">
                    {t.cart.orderSuccessTitle}
                  </h3>
                  <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t.cart.orderSuccessDesc}
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-6 min-h-[46px] rounded-xl bg-[var(--text)] px-6 text-xs font-semibold text-[var(--bg)]"
                  >
                    {t.cart.continueShopping}
                  </button>
                </div>
              ) : detailed.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="font-serif-display text-2xl font-medium text-[var(--text)]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-1.5 max-w-[240px] text-xs text-[var(--text-secondary)]">
                    {t.cart.emptyDesc}
                  </p>
                </div>
              ) : step === 'checkout' ? (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.cart.customerName}
                    </label>
                    <input
                      type="text"
                      required
                      value={customer}
                      onChange={(e) => setCustomer(e.target.value)}
                      className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.cart.customerPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.cart.customerAddress}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  {detailed.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-display truncate text-lg font-semibold text-[var(--text)]">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Remove item"
                            className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)]">{item.volume}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[22px] text-center text-xs font-semibold text-[var(--text)]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[var(--text)]">
                            ${item.price * item.qty}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {detailed.length > 0 && step !== 'success' && (
              <div className="border-t border-[var(--border)] p-5">
                <div className="mb-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{t.cart.subtotal}</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{t.cart.shipping}</span>
                    <span>{shipping === 0 ? t.cart.free : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border)] pt-2 text-base font-semibold text-[var(--text)]">
                    <span>{t.cart.total}</span>
                    <span>${total}</span>
                  </div>
                </div>

                {step === 'checkout' ? (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('bag')}
                      className="min-h-[48px] rounded-xl border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {t.cart.cancel}
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="min-h-[48px] flex-1 rounded-xl bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
                    >
                      {t.cart.placeOrder}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="min-h-[48px] w-full rounded-xl bg-[var(--text)] px-4 text-sm font-semibold text-[var(--bg)] hover:opacity-90"
                  >
                    {t.cart.checkout}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
