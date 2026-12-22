import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { translations } from '../i18n/translations'
import { initialProducts, initialOrders, initialStoreInfo } from '../data/initialData'
import { notifyNewOrder } from '../utils/telegram'

const AppContext = createContext(null)

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore storage quota errors
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage('aurevail_theme', 'dark'))
  const [snowMode, setSnowMode] = useState(() => readStorage('aurevail_snow', true))
  const [lang, setLang] = useState(() => readStorage('aurevail_lang', 'uz'))

  const [products, setProducts] = useState(() => readStorage('aurevail_products', initialProducts))
  const [orders, setOrders] = useState(() => readStorage('aurevail_orders', initialOrders))
  const [storeInfo, setStoreInfo] = useState(() => readStorage('aurevail_store_info', initialStoreInfo))
  const [favorites, setFavorites] = useState(() => readStorage('aurevail_favorites', ['av-01', 'av-02']))
  const [cart, setCart] = useState(() => readStorage('aurevail_cart', []))

  const [isAdminAuth, setIsAdminAuth] = useState(() => {
    try {
      return sessionStorage.getItem('aurevail_admin_auth') === 'true'
    } catch {
      return false
    }
  })

  const [activeView, setActiveView] = useState('store') // 'store' | 'admin'
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [adminLoginOpen, setAdminLoginOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [catalogFilter, setCatalogFilter] = useState('all')
  const [toasts, setToasts] = useState([])

  const t = translations[lang] || translations.en

  // Sync DOM theme & snow classes
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    writeStorage('aurevail_theme', theme)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('snow-mode', snowMode)
    writeStorage('aurevail_snow', snowMode)
  }, [snowMode])

  useEffect(() => {
    document.documentElement.lang = lang
    writeStorage('aurevail_lang', lang)
  }, [lang])

  useEffect(() => writeStorage('aurevail_products', products), [products])
  useEffect(() => writeStorage('aurevail_orders', orders), [orders])
  useEffect(() => writeStorage('aurevail_store_info', storeInfo), [storeInfo])
  useEffect(() => writeStorage('aurevail_favorites', favorites), [favorites])
  useEffect(() => writeStorage('aurevail_cart', cart), [cart])

  const pushToast = useCallback((message, type = 'default') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev.slice(-2), { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 2600)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const toggleSnow = useCallback(() => {
    setSnowMode((prev) => !prev)
  }, [])

  const toggleFavorite = useCallback(
    (productId) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId)
        if (exists) {
          pushToast(t.toasts.favRemoved)
          return prev.filter((id) => id !== productId)
        }
        pushToast(t.toasts.favAdded)
        return [...prev, productId]
      })
    },
    [pushToast, t.toasts.favAdded, t.toasts.favRemoved],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [])

  const addToCart = useCallback(
    (productId, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId)
        if (existing) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, qty: item.qty + qty } : item,
          )
        }
        return [...prev, { productId, qty }]
      })
      pushToast(t.toasts.cartAdded)
    },
    [pushToast, t.toasts.cartAdded],
  )

  const updateCartQty = useCallback((productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.productId === productId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const placeOrder = useCallback(
    ({ customer, phone, address }) => {
      const items = cart
        .map((c) => {
          const p = products.find((prod) => prod.id === c.productId)
          if (!p) return null
          return { id: p.id, name: p.name, qty: c.qty, price: p.price, image: p.image, volume: p.volume }
        })
        .filter(Boolean)

      if (!items.length) return null

      const total = items.reduce((sum, item) => sum + item.price * item.qty, 0) + Number(storeInfo.deliveryFee || 0)
      const order = {
        id: `AV-${Math.floor(2605 + Math.random() * 7000)}`,
        customer,
        phone,
        address,
        items,
        total,
        status: 'pending',
        date: new Date().toISOString().slice(0, 10),
      }
      setOrders((prev) => [order, ...prev])
      // Reduce stock smoothly
      setProducts((prev) =>
        prev.map((prod) => {
          const ordered = items.find((i) => i.id === prod.id)
          if (!ordered) return prod
          return { ...prod, stock: Math.max(0, prod.stock - ordered.qty) }
        }),
      )
      setCart([])
      pushToast(t.toasts.orderPlaced)
      void notifyNewOrder(order, storeInfo)
      return order
    },
    [cart, products, storeInfo, pushToast, t.toasts.orderPlaced],
  )

  const loginAdmin = useCallback(
    (username, password) => {
      if (username.trim().toLowerCase() === 'salom' && password.trim() === '0000') {
        setIsAdminAuth(true)
        try {
          sessionStorage.setItem('aurevail_admin_auth', 'true')
        } catch {
          // ignore
        }
        setAdminLoginOpen(false)
        setSidebarOpen(false)
        setActiveView('admin')
        pushToast(t.toasts.loggedIn)
        return true
      }
      return false
    },
    [pushToast, t.toasts.loggedIn],
  )

  const logoutAdmin = useCallback(() => {
    setIsAdminAuth(false)
    try {
      sessionStorage.removeItem('aurevail_admin_auth')
    } catch {
      // ignore
    }
    setActiveView('store')
    pushToast(t.toasts.loggedOut)
  }, [pushToast, t.toasts.loggedOut])

  const openAdminRequest = useCallback(() => {
    setSidebarOpen(false)
    if (isAdminAuth) {
      setActiveView('admin')
    } else {
      setAdminLoginOpen(true)
    }
  }, [isAdminAuth])

  const saveProduct = useCallback(
    (productData) => {
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === productData.id)
        if (exists) {
          return prev.map((p) => (p.id === productData.id ? { ...p, ...productData } : p))
        }
        return [productData, ...prev]
      })
      pushToast(t.toasts.productSaved)
    },
    [pushToast, t.toasts.productSaved],
  )

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId))
      setFavorites((prev) => prev.filter((id) => id !== productId))
      setCart((prev) => prev.filter((item) => item.productId !== productId))
      pushToast(t.toasts.productDeleted)
    },
    [pushToast, t.toasts.productDeleted],
  )

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
  }, [])

  const updateStoreInfo = useCallback(
    (nextInfo) => {
      setStoreInfo((prev) => ({ ...prev, ...nextInfo }))
      pushToast(t.toasts.storeUpdated)
    },
    [pushToast, t.toasts.storeUpdated],
  )

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      snowMode,
      toggleSnow,
      lang,
      setLang,
      t,
      products,
      orders,
      storeInfo,
      favorites,
      toggleFavorite,
      clearFavorites,
      cart,
      cartCount,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      placeOrder,
      isAdminAuth,
      loginAdmin,
      logoutAdmin,
      openAdminRequest,
      saveProduct,
      deleteProduct,
      updateOrderStatus,
      updateStoreInfo,
      activeView,
      setActiveView,
      sidebarOpen,
      setSidebarOpen,
      cartOpen,
      setCartOpen,
      favoritesOpen,
      setFavoritesOpen,
      adminLoginOpen,
      setAdminLoginOpen,
      quickViewProduct,
      setQuickViewProduct,
      catalogFilter,
      setCatalogFilter,
      toasts,
      pushToast,
    }),
    [
      theme,
      toggleTheme,
      snowMode,
      toggleSnow,
      lang,
      t,
      products,
      orders,
      storeInfo,
      favorites,
      toggleFavorite,
      clearFavorites,
      cart,
      cartCount,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      placeOrder,
      isAdminAuth,
      loginAdmin,
      logoutAdmin,
      openAdminRequest,
      saveProduct,
      deleteProduct,
      updateOrderStatus,
      updateStoreInfo,
      activeView,
      sidebarOpen,
      cartOpen,
      favoritesOpen,
      adminLoginOpen,
      quickViewProduct,
      catalogFilter,
      toasts,
      pushToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
