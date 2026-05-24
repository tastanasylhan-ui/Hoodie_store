import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { useStore } from '../hooks/useStore.js'
import { useI18n } from '../hooks/useI18n'
import { formatUSD } from '../utils/formatters'

const COLORS = ['#7c3aed', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chartTooltip">
      {label && <p className="chartTooltipLabel">{label}</p>}
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color || entry.fill, margin: '2px 0' }}>
          {entry.name}: {typeof entry.value === 'number' && entry.value > 10 ? formatUSD(entry.value) : entry.value}
        </p>
      ))}
    </div>
  )
}

export default function DashboardStats() {
  const { products, totalProducts, totalValue, categories } = useStore()
  const { t } = useI18n()
  const categoryCount = categories.filter((c) => c !== 'All').length

  const categoryData = useMemo(() => {
    return categories
      .filter((c) => c !== 'All')
      .map((cat) => ({
        name: cat,
        count: products.filter((p) => p.category === cat).length,
        value: products.filter((p) => p.category === cat).reduce((s, p) => s + p.price, 0),
      }))
  }, [products, categories])

  const priceData = useMemo(() => {
    const buckets = [
      { name: '$0–$40', min: 0, max: 40 },
      { name: '$40–$55', min: 40, max: 55 },
      { name: '$55–$65', min: 55, max: 65 },
      { name: '$65+', min: 65, max: Infinity },
    ]
    return buckets.map((b) => ({
      name: b.name,
      count: products.filter((p) => p.price >= b.min && p.price < b.max).length,
    }))
  }, [products])

  if (products.length === 0) {
    return (
      <section className="panel statsGrid">
        <p className="muted">{t.noData}</p>
      </section>
    )
  }

  return (
    <div className="dashboardStatsWrap">
      <section className="panel statsGrid">
        <article className="kpi">
          <p className="kpiLabel">{t.totalProducts}</p>
          <p className="kpiValue">{totalProducts}</p>
        </article>
        <article className="kpi">
          <p className="kpiLabel">{t.totalValue}</p>
          <p className="kpiValue">{formatUSD(totalValue)}</p>
        </article>
        <article className="kpi">
          <p className="kpiLabel">{t.numCategories}</p>
          <p className="kpiValue">{categoryCount}</p>
        </article>
      </section>

      <div className="chartsGrid">
        <section className="panel chartPanel">
          <h3 className="panelTitle">{t.productsByCategory}</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={categoryData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Products" radius={[6, 6, 0, 0]}>
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="panel chartPanel">
          <h3 className="panelTitle">{t.priceDistribution}</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={priceData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={88}
                label={({ name, percent }) =>
                  percent > 0 ? `${name} (${Math.round(percent * 100)}%)` : ''
                }
                labelLine={false}
              >
                {priceData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend formatter={(val) => <span style={{ color: 'var(--muted)', fontSize: 12 }}>{val}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </section>

        <section className="panel chartPanel chartPanel--wide">
          <h3 className="panelTitle">{t.inventoryValue}</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData} margin={{ top: 4, right: 8, left: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} />
              <YAxis tickFormatter={(v) => `$${v}`} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Value ($)" radius={[6, 6, 0, 0]}>
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[(i + 2) % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  )
}
