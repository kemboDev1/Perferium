import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Building2,
  ArrowLeft,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  DollarSign,
  TrendingUp,
  Sun,
  Moon,
  X,
  Check,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { useApp } from '../context/AppContext'
import { AVAILABLE_IMAGES, revenueHistory } from '../data/initialData'

const PIE_COLORS = ['#cbb286', '#7fa1c3', '#4f6f8f']

const EMPTY_PRODUCT = {
  id: '',
  name: '',
  subtitleText: '',
  category: 'unisex',
  winter: true,
  featured: false,
  price: 220,
  volume: '100 ml',
  concentration: '30%',
  longevity: '12–14h',
  stock: 15,
  image: AVAILABLE_IMAGES[0].url,
  topNotes: 'Bergamot, Cedar',
}

export function AdminDashboard() {
  const {
    t,
    theme,
    toggleTheme,
    products,
    orders,
    storeInfo,
    setActiveView,
    logoutAdmin,
    saveProduct,
    deleteProduct,
    updateOrderStatus,
    updateStoreInfo,
  } = useApp()

  const [tab, setTab] = useState('overview') // 'overview' | 'products' | 'orders' | 'store'
  const [editingProduct, setEditingProduct] = useState(null)
  const [formState, setFormState] = useState(EMPTY_PRODUCT)
  const [storeForm, setStoreForm] = useState(storeInfo)

  // Real-time KPI calculations combining baseline history + live orders
  const liveOrderRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    [orders],
  )
  const totalRevenue = 38900 + liveOrderRevenue
  const netIncome = Math.round(totalRevenue * 0.48)
  const avgOrder = orders.length > 0 ? Math.round(liveOrderRevenue / orders.length) : 0
  const totalStock = useMemo(() => products.reduce((s, p) => s + Number(p.stock || 0), 0), [products])
  const targetPct = Math.min(
    100,
    Math.round((totalRevenue / Math.max(1, Number(storeInfo.monthlyTarget || 1))) * 100),
  )

  const chartData = useMemo(() => {
    const clone = revenueHistory.map((item) => ({ ...item }))
    clone[clone.length - 1] = {
      ...clone[clone.length - 1],
      revenue: totalRevenue,
      net: netIncome,
    }
    return clone
  }, [totalRevenue, netIncome])

  const categoryData = useMemo(() => {
    const counts = { her: 0, him: 0, unisex: 0 }
    products.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += Math.max(1, p.stock)
    })
    return [
      { name: t.catalog.her, value: counts.her },
      { name: t.catalog.him, value: counts.him },
      { name: t.catalog.unisex, value: counts.unisex },
    ]
  }, [products, t.catalog.her, t.catalog.him, t.catalog.unisex])

  const navItems = [
    { key: 'overview', label: t.admin.tabs.overview, icon: LayoutDashboard },
    { key: 'products', label: t.admin.tabs.products, icon: Package },
    { key: 'orders', label: t.admin.tabs.orders, icon: ShoppingCart },
    { key: 'store', label: t.admin.tabs.store, icon: Building2 },
  ]

  const openCreateModal = () => {
    setFormState({ ...EMPTY_PRODUCT, id: `av-${Date.now().toString(36)}` })
    setEditingProduct('new')
  }

  const openEditModal = (product) => {
    setFormState({
      id: product.id,
      name: product.name,
      subtitleText: product.subtitle?.en || '',
      category: product.category,
      winter: Boolean(product.winter),
      featured: Boolean(product.featured),
      price: product.price,
      volume: product.volume,
      concentration: product.concentration,
      longevity: product.longevity,
      stock: product.stock,
      image: product.image,
      topNotes: product.notes?.top?.en || '',
    })
    setEditingProduct(product.id)
  }

  const handleSaveProduct = (e) => {
    e.preventDefault()
    if (!formState.name.trim()) return
    const existing = products.find((p) => p.id === formState.id)
    const next = {
      id: formState.id,
      name: formState.name.trim(),
      subtitle: {
        en: formState.subtitleText || 'Signature Winter Extrait',
        ru: existing?.subtitle?.ru || formState.subtitleText || 'Зимний экстракт',
        uz: existing?.subtitle?.uz || formState.subtitleText || 'Qishki ekstrakt',
      },
      category: formState.category,
      winter: Boolean(formState.winter),
      featured: Boolean(formState.featured),
      price: Math.max(1, Number(formState.price) || 0),
      volume: formState.volume || '100 ml',
      concentration: formState.concentration || '30%',
      longevity: formState.longevity || '12–14h',
      stock: Math.max(0, Number(formState.stock) || 0),
      image: formState.image || AVAILABLE_IMAGES[0].url,
      notes: {
        top: {
          en: formState.topNotes || 'Bergamot, Frost Cardamom',
          ru: existing?.notes?.top?.ru || formState.topNotes || 'Бергамот, кардамон',
          uz: existing?.notes?.top?.uz || formState.topNotes || 'Bergamot, kardamon',
        },
        heart: existing?.notes?.heart || { en: 'Orris, Cedar', ru: 'Ирис, кедр', uz: 'Iris, kedr' },
        base: existing?.notes?.base || { en: 'Amber, Musk', ru: 'Амбра, мускус', uz: 'Ambra, mushk' },
      },
      description: existing?.description || {
        en: 'Crafted in small numbered batches at the Aurevail winter atelier.',
        ru: 'Создан малой номерной партией в зимнем ателье Aurevail.',
        uz: 'Aurevail qishki atelyesida kichik raqamlangan partiyada yaratilgan.',
      },
    }
    saveProduct(next)
    setEditingProduct(null)
  }

  const handleSaveStore = (e) => {
    e.preventDefault()
    updateStoreInfo({
      ...storeForm,
      monthlyTarget: Number(storeForm.monthlyTarget) || 0,
      deliveryFee: Number(storeForm.deliveryFee) || 0,
    })
  }

  const statusBadge = (status) => {
    if (status === 'delivered') {
      return 'bg-[var(--success)]/12 text-[var(--success)] border-[var(--success)]/25'
    }
    if (status === 'shipped') {
      return 'bg-[var(--frost-soft)] text-[var(--frost)] border-[var(--frost)]/30'
    }
    return 'bg-[var(--warning)]/12 text-[var(--warning)] border-[var(--warning)]/25'
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Admin Sidebar (Desktop) */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] lg:flex">
          <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-5 py-5">
            <img src="/favicon.svg" alt="Aurevail" className="h-9 w-9 rounded-xl" />
            <div>
              <p className="font-serif-display text-xl font-semibold leading-none">{t.brand}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {t.admin.title}
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-1 p-3">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = tab === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--text)] text-[var(--bg)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="space-y-2 border-t border-[var(--border)] p-3">
            <div className="rounded-xl bg-[var(--bg-subtle)] px-3.5 py-2.5 text-[11px]">
              <p className="text-[var(--text-muted)]">{t.footer.stirLabel}</p>
              <p className="mt-0.5 font-mono font-semibold text-[var(--text)]">{storeInfo.stir}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('store')}
              className="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.admin.backToStore}</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              className="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3.5 text-xs font-semibold text-[var(--danger)] hover:bg-[var(--danger)]/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.sidebar.signOut}</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-glass)] px-4 py-3 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveView('store')}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text)] lg:hidden"
                aria-label={t.admin.backToStore}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <h1 className="font-serif-display text-2xl font-semibold leading-none sm:text-3xl">
                  {navItems.find((n) => n.key === tab)?.label}
                </h1>
                <p className="mt-0.5 hidden text-[11px] text-[var(--text-muted)] sm:block">
                  {storeInfo.legalEntity} · STIR {storeInfo.stir}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={logoutAdmin}
                className="flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--danger)] hover:bg-[var(--danger)]/10 lg:hidden"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Mobile Tabs */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = tab === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold ${
                    active
                      ? 'bg-[var(--text)] text-[var(--bg)]'
                      : 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>

          <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
            {/* OVERVIEW TAB */}
            {tab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                  {[
                    {
                      label: t.admin.kpi.revenue,
                      value: `$${totalRevenue.toLocaleString()}`,
                      sub: t.admin.kpi.growth,
                      icon: DollarSign,
                    },
                    {
                      label: t.admin.kpi.monthlyNet,
                      value: `$${netIncome.toLocaleString()}`,
                      sub: '48% margin',
                      icon: TrendingUp,
                    },
                    {
                      label: t.admin.kpi.orders,
                      value: orders.length,
                      sub: `${t.admin.kpi.avgOrder}: $${avgOrder}`,
                      icon: ShoppingCart,
                    },
                    {
                      label: t.admin.kpi.inventory,
                      value: totalStock,
                      sub: `${products.length} SKUs`,
                      icon: Package,
                    },
                  ].map((kpi) => {
                    const Icon = kpi.icon
                    return (
                      <div key={kpi.label} className="surface-card rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                            {kpi.label}
                          </span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                            <Icon className="h-4 w-4" />
                          </div>
                        </div>
                        <p className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl">
                          {kpi.value}
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--success)]">{kpi.sub}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Target Progress */}
                <div className="surface-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{t.admin.storeForm.targetProgress}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        ${totalRevenue.toLocaleString()} / $
                        {Number(storeInfo.monthlyTarget || 0).toLocaleString()}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                      {targetPct}%
                    </span>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                      style={{ width: `${targetPct}%` }}
                    />
                  </div>
                </div>

                {/* Charts */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="surface-card rounded-2xl p-5 lg:col-span-8">
                    <div className="mb-4">
                      <h2 className="text-base font-semibold">{t.admin.charts.revenueTitle}</h2>
                      <p className="text-xs text-[var(--text-muted)]">{t.admin.charts.revenueSub}</p>
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#cbb286" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#cbb286" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#7fa1c3" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#7fa1c3" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8896a6' }} />
                          <YAxis tick={{ fontSize: 11, fill: '#8896a6' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: theme === 'dark' ? '#141b26' : '#ffffff',
                              borderColor: 'rgba(148,163,184,0.25)',
                              borderRadius: '12px',
                              fontSize: '12px',
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            name={t.admin.kpi.revenue}
                            stroke="#cbb286"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#revGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="net"
                            name={t.admin.kpi.monthlyNet}
                            stroke="#7fa1c3"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#netGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="surface-card rounded-2xl p-5 lg:col-span-4">
                    <div className="mb-4">
                      <h2 className="text-base font-semibold">{t.admin.charts.categoryTitle}</h2>
                      <p className="text-xs text-[var(--text-muted)]">
                        {t.admin.charts.categorySub}
                      </p>
                    </div>
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={48}
                            outerRadius={76}
                            paddingAngle={4}
                          >
                            {categoryData.map((entry, idx) => (
                              <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs">
                      {categoryData.map((item, idx) => (
                        <div key={item.name} className="flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                          />
                          <span className="text-[var(--text-secondary)]">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* PRODUCTS TAB */}
            {tab === 'products' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--text)] px-4 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{t.admin.actions.addProduct}</span>
                  </button>
                </div>

                <div className="surface-card overflow-hidden rounded-2xl">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">{t.admin.table.product}</th>
                          <th className="px-4 py-3 font-semibold">{t.admin.table.category}</th>
                          <th className="px-4 py-3 font-semibold">{t.admin.table.price}</th>
                          <th className="px-4 py-3 font-semibold">{t.admin.table.stock}</th>
                          <th className="px-4 py-3 font-semibold">{t.admin.table.status}</th>
                          <th className="px-4 py-3 text-right font-semibold">
                            {t.admin.table.actions}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {products.map((p) => (
                          <tr key={p.id} className="transition-colors hover:bg-[var(--bg-subtle)]/40">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="h-11 w-10 rounded-lg object-cover"
                                />
                                <div>
                                  <p className="font-semibold text-[var(--text)]">{p.name}</p>
                                  <p className="text-[11px] text-[var(--text-muted)]">
                                    {p.volume} · {p.concentration}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 capitalize text-[var(--text-secondary)]">
                              {p.category}
                            </td>
                            <td className="px-4 py-3 font-semibold">${p.price}</td>
                            <td className="px-4 py-3 text-[var(--text-secondary)]">{p.stock}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                  p.stock <= 0
                                    ? 'border-[var(--danger)]/30 bg-[var(--danger)]/10 text-[var(--danger)]'
                                    : p.stock <= 8
                                      ? 'border-[var(--warning)]/30 bg-[var(--warning)]/10 text-[var(--warning)]'
                                      : 'border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)]'
                                }`}
                              >
                                {p.stock <= 0
                                  ? t.admin.table.soldOut
                                  : p.stock <= 8
                                    ? t.admin.table.lowStock
                                    : t.admin.table.inStock}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(p)}
                                  aria-label={t.admin.actions.edit}
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteProduct(p.id)}
                                  aria-label={t.admin.actions.delete}
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ORDERS TAB */}
            {tab === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="surface-card overflow-hidden rounded-2xl"
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      <tr>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.orderId}</th>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.customer}</th>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.items}</th>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.total}</th>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.date}</th>
                        <th className="px-4 py-3 font-semibold">{t.admin.table.status}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="transition-colors hover:bg-[var(--bg-subtle)]/40"
                        >
                          <td className="px-4 py-3 font-mono text-xs font-semibold">{order.id}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-[var(--text)]">{order.customer}</p>
                            <p className="text-[11px] text-[var(--text-muted)]">{order.phone}</p>
                          </td>
                          <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">
                            {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                          </td>
                          <td className="px-4 py-3 font-semibold">${order.total}</td>
                          <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
                            {order.date}
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold focus:outline-none ${statusBadge(
                                order.status,
                              )}`}
                            >
                              <option value="pending">{t.admin.table.pending}</option>
                              <option value="shipped">{t.admin.table.shipped}</option>
                              <option value="delivered">{t.admin.table.delivered}</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* STORE & STIR TAB */}
            {tab === 'store' && (
              <motion.form
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSaveStore}
                className="surface-card rounded-2xl p-5 sm:p-7"
              >
                <div className="mb-6">
                  <h2 className="font-serif-display text-3xl font-semibold">
                    {t.admin.storeForm.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {t.admin.storeForm.subtitle}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { key: 'storeName', label: t.admin.storeForm.storeName },
                    { key: 'legalEntity', label: t.admin.storeForm.legalEntity },
                    { key: 'stir', label: t.admin.storeForm.stir, mono: true },
                    { key: 'oked', label: t.admin.storeForm.oked, mono: true },
                    { key: 'bankAccount', label: t.admin.storeForm.bankAccount, mono: true },
                    { key: 'director', label: t.admin.storeForm.director },
                    { key: 'phone', label: t.admin.storeForm.phone },
                    { key: 'email', label: t.admin.storeForm.email },
                    {
                      key: 'monthlyTarget',
                      label: t.admin.storeForm.monthlyTarget,
                      type: 'number',
                    },
                    {
                      key: 'deliveryFee',
                      label: t.admin.storeForm.deliveryFee,
                      type: 'number',
                    },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                        {field.label}
                      </label>
                      <input
                        type={field.type || 'text'}
                        value={storeForm[field.key] ?? ''}
                        onChange={(e) =>
                          setStoreForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className={`min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none ${
                          field.mono ? 'font-mono' : ''
                        }`}
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      {t.admin.storeForm.address}
                    </label>
                    <input
                      type="text"
                      value={storeForm.address ?? ''}
                      onChange={(e) =>
                        setStoreForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      className="min-h-[46px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--text)] px-6 text-sm font-semibold text-[var(--bg)] hover:opacity-90"
                  >
                    <Check className="h-4 w-4" />
                    <span>{t.admin.storeForm.saveBtn}</span>
                  </button>
                </div>
              </motion.form>
            )}
          </main>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            onClick={() => setEditingProduct(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-serif-display text-2xl font-semibold">
                {editingProduct === 'new' ? t.admin.actions.addProduct : t.admin.actions.edit}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.name}
                </label>
                <input
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.subtitle}
                </label>
                <input
                  value={formState.subtitleText}
                  onChange={(e) => setFormState((s) => ({ ...s, subtitleText: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.table.category}
                </label>
                <select
                  value={formState.category}
                  onChange={(e) => setFormState((s) => ({ ...s, category: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="her">{t.catalog.her}</option>
                  <option value="him">{t.catalog.him}</option>
                  <option value="unisex">{t.catalog.unisex}</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.volume}
                </label>
                <input
                  value={formState.volume}
                  onChange={(e) => setFormState((s) => ({ ...s, volume: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.priceUsd}
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formState.price}
                  onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.stockCount}
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formState.stock}
                  onChange={(e) => setFormState((s) => ({ ...s, stock: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.imageUrl}
                </label>
                <select
                  value={formState.image}
                  onChange={(e) => setFormState((s) => ({ ...s, image: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                >
                  {AVAILABLE_IMAGES.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  {t.admin.actions.topNotes}
                </label>
                <input
                  value={formState.topNotes}
                  onChange={(e) => setFormState((s) => ({ ...s, topNotes: e.target.value }))}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] sm:col-span-2">
                <input
                  type="checkbox"
                  checked={formState.winter}
                  onChange={(e) => setFormState((s) => ({ ...s, winter: e.target.checked }))}
                  className="h-4 w-4 rounded accent-[var(--accent)]"
                />
                {t.admin.actions.winterEdition}
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="min-h-[44px] rounded-xl border border-[var(--border)] px-4 text-xs font-semibold text-[var(--text-secondary)]"
              >
                {t.admin.actions.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[var(--text)] px-5 text-xs font-semibold text-[var(--bg)]"
              >
                {t.admin.actions.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
