// ============================================================
// FlowDesk — main.jsx  (everything in one file)
// Put this in:  src/main.jsx
// ============================================================
import React, { useState, useEffect, useCallback, createContext, useContext } from 'react'
import ReactDOM from 'react-dom/client'
import { createClient } from '@supabase/supabase-js'
import FlowDesk, { DataCtx } from './App'

/* ---------- Supabase connection ---------- */
const SB_URL = import.meta.env.VITE_SUPABASE_URL
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const isConfigured = Boolean(SB_URL && SB_KEY)
const supabase = isConfigured ? createClient(SB_URL, SB_KEY) : null


/* ---------- shows any crash on screen instead of a blank page ---------- */
class ErrorBoundary extends React.Component {
  constructor(p){ super(p); this.state={err:null,info:null} }
  static getDerivedStateFromError(err){ return {err} }
  componentDidCatch(err,info){ this.setState({info}); console.error('[FlowDesk crash]',err,info) }
  render(){
    if(!this.state.err) return this.props.children
    const msg = String(this.state.err && (this.state.err.stack || this.state.err.message || this.state.err))
    return (
      <div style={{minHeight:'100vh',background:'#f5f5f5',padding:24,
        fontFamily:'-apple-system, Segoe UI, sans-serif'}}>
        <div style={{maxWidth:760,margin:'40px auto',background:'#fff',borderRadius:12,
          padding:28,boxShadow:'0 4px 16px rgba(0,0,0,.08)'}}>
          <div style={{fontSize:20,fontWeight:800,color:'#1f2937',marginBottom:6}}>
            Something went wrong</div>
          <div style={{fontSize:13,color:'#6b7280',marginBottom:18}}>
            Copy the text below and send it — it says exactly what broke.</div>
          <pre style={{background:'#fef2f2',border:'1px solid #fecaca',color:'#b91c1c',
            padding:14,borderRadius:8,fontSize:11,lineHeight:1.5,whiteSpace:'pre-wrap',
            wordBreak:'break-word',maxHeight:320,overflow:'auto'}}>{msg}</pre>
          <button onClick={()=>location.reload()} style={{marginTop:16,padding:'11px 20px',
            borderRadius:8,border:'none',background:'#ec4899',color:'#fff',fontSize:14,
            fontWeight:700,cursor:'pointer'}}>Reload</button>
        </div>
      </div>
    )
  }
}

/* ---------- Auth ---------- */
const AuthCtx = createContext({})
const useAuth = () => useContext(AuthCtx)

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [business, setBusiness] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isConfigured) { setLoading(false); return }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) { setUser(session.user); loadProfile(session.user.id) }
      else setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) { setUser(session.user); loadProfile(session.user.id) }
      else { setUser(null); setProfile(null); setBusiness(null); setLoading(false) }
    })
    return () => subscription.unsubscribe()
  }, [])

  async function loadProfile(userId) {
    try {
      const { data: prof } = await supabase
        .from('user_profiles').select('*').eq('id', userId).maybeSingle()
      setProfile(prof)

      // Platform owner: pick the first business so the dashboard has context
      if (prof?.role === 'platform_owner') {
        const { data: biz } = await supabase
          .from('businesses').select('*').limit(1).maybeSingle()
        setBusiness(biz || null)
      } else {
        const { data: staffRow } = await supabase
          .from('business_staff').select('business_id, businesses(*)')
          .eq('user_id', userId).maybeSingle()
        setBusiness(staffRow?.businesses || null)
      }
    } catch (e) {
      console.error('Profile load failed:', e)
    } finally {
      setLoading(false)
    }
  }

  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  const signOut = async () => {
    await supabase.auth.signOut()
    setUser(null); setProfile(null); setBusiness(null)
  }

  return (
    <AuthCtx.Provider value={{
      user, profile, business, loading, signIn, signOut, isConfigured,
      role: profile?.role,
      isPlatformOwner: profile?.role === 'platform_owner',
      isClient: profile?.role === 'client',
    }}>
      {children}
    </AuthCtx.Provider>
  )
}

/* ---------- Data loading ---------- */
// Loads every dataset for the signed-in business and feeds FlowDesk.

const initials = (n = '?') => n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
const num = v => Number(v || 0)

function DataProvider({ children }) {
  const { business, isPlatformOwner, isConfigured: authed } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const reload = useCallback(async () => {
    if (!isConfigured) { setLoading(false); return }   // demo mode
    const bid = business?.id
    if (!bid && !isPlatformOwner) { setLoading(false); return }
    setLoading(true); setError(null)

    try {
      // each table loads independently — one failure can't blank the app
      const failed = []
      const T = async (name, sel = '*') => {
        if (!bid) return { data: [] }
        try {
          const res = await supabase.from(name).select(sel).eq('business_id', bid)
          if (res.error) throw res.error
          return res
        } catch (err) {
          console.warn(`[FlowDesk] could not load "${name}":`, err.message || err)
          failed.push(name)
          // retry with a plain select in case a joined column was the problem
          try {
            const res2 = await supabase.from(name).select('*').eq('business_id', bid)
            if (!res2.error) return res2
          } catch (_) {}
          return { data: [] }
        }
      }

      const [
        appts, services, staff, clients, products, suppliers, pos, adjustments,
        accounts, journal, bankLines, estimates, bills, invoices, txns,
        packages, waitlist, businesses,
      ] = await Promise.all([
        T('appointments', 'id,start_time,duration_minutes,status,amount,paid,service_id,staff_id,clients(name)'),
        T('services', 'id,name,category,duration_minutes,price,deposit_amount'),
        T('business_staff', 'id,name,role,working_days,hours_start,hours_end,color'),
        T('clients'),
        T('products', 'id,sku,name,category,cost,price,qty_on_hand,reorder_point,suppliers(name),service_products(service_id)'),
        T('suppliers', 'id,name,contact_email,phone,payment_terms,balance_owed,products(id)'),
        T('purchase_orders', 'id,po_number,status,order_date,expected_date,suppliers(name),purchase_order_items(product_name,qty,unit_cost)'),
        T('stock_adjustments', 'id,qty_change,reason,adjusted_by,created_at,products(name)'),
        T('chart_of_accounts'),
        T('journal_entries'),
        T('bank_statement_lines'),
        T('estimates', 'id,estimate_number,client_name,status,issue_date,expiry_date,estimate_items(description,rate)'),
        T('bills'),
        T('invoices', 'id,invoice_number,client_name,total,due_date,issue_date,status,invoice_items(description,qty,rate),invoice_payments(id,paid_on,amount,method,reference)'),
        T('transactions', '*,clients(name)'),
        T('packages', 'id,name,type,price,includes_description,package_sales(status)'),
        T('waitlist', 'id,client_name,staff_preference,availability_note,created_at,services(name)'),
        isPlatformOwner ? supabase.from('businesses').select('id,name,plan,status,mrr,business_staff(id)') : { data: [] },
      ])

      const rows = r => r?.data || []

      // ---- shape to exactly what the UI expects ----
      const svc = rows(services).map(s => ({
        id: s.id, name: s.name, cat: s.category, icon: 'ti-sparkles',
        dur: s.duration_minutes, price: num(s.price), deposit: num(s.deposit_amount),
        desc: s.category ? `${s.category} service` : '', staffIds: [],
      }))

      const stf = rows(staff).map(s => ({
        id: s.id, name: s.name, role: s.role, av: initials(s.name),
        color: s.color || '#ec4899',
        days: s.working_days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        hours: { start: s.hours_start || '09:00', end: s.hours_end || '17:00' },
      }))

      const apt = rows(appts).map(a => {
        const d = new Date(a.start_time)
        return {
          id: a.id,
          day: d.toLocaleDateString('en-ZA', { weekday: 'short' }) + ' ' + d.getDate(),
          start: d.getHours() * 60 + d.getMinutes(),
          dur: a.duration_minutes, client: a.clients?.name || 'Client',
          serviceId: a.service_id, staffId: a.staff_id,
          status: a.status, paid: a.paid, amount: num(a.amount),
        }
      })

      const cli = rows(clients).map(c => ({
        id: c.id, name: c.name, email: c.email, phone: c.phone,
        visits: c.total_visits || 0, ltv: num(c.lifetime_value),
        status: c.status, tags: c.tags || [], av: initials(c.name),
        notes: c.notes || '', last: c.last_visit || '—', next: c.next_appointment || null,
        joined: new Date(c.created_at).toLocaleDateString('en-ZA', { month: 'short', year: 'numeric' }),
        avg: c.total_visits ? Math.round(num(c.lifetime_value) / c.total_visits) : 0,
      }))

      // journal-derived debit/credit totals per account
      const dr = {}, cr = {}
      rows(journal).forEach(e => {
        dr[e.debit_account] = (dr[e.debit_account] || 0) + num(e.amount)
        cr[e.credit_account] = (cr[e.credit_account] || 0) + num(e.amount)
      })

      // aged receivables from unpaid invoices
      const buckets = {}
      rows(invoices).filter(i => i.status !== 'paid').forEach(i => {
        const days = Math.floor((Date.now() - new Date(i.due_date).getTime()) / 864e5)
        const b = buckets[i.client_name] ||= {
          client: i.client_name, av: initials(i.client_name),
          current: 0, d30: 0, d60: 0, d90: 0,
        }
        const amt = num(i.total)
        if (days <= 0) b.current += amt
        else if (days <= 30) b.d30 += amt
        else if (days <= 60) b.d60 += amt
        else b.d90 += amt
      })

      setData({
        appts: apt, services: svc, staff: stf, clients: cli,
        bookings: apt.slice(0, 8).map(a => ({
          ...a, time: String(Math.floor(a.start / 60)).padStart(2, '0') + ':' +
            String(a.start % 60).padStart(2, '0'),
          service: svc.find(s => s.id === a.serviceId)?.name || 'Service',
          staff: stf.find(s => s.id === a.staffId)?.name || '—',
          av: initials(a.client),
        })),
        products: rows(products).map(p => ({
          id: p.id, sku: p.sku, name: p.name, cat: p.category,
          cost: num(p.cost), price: num(p.price),
          qty: p.qty_on_hand, reorder: p.reorder_point,
          supplier: p.suppliers?.name || '—',
          usedIn: (p.service_products || []).map(x => x.service_id),
        })),
        suppliers: rows(suppliers).map(s => ({
          id: s.id, name: s.name, contact: s.contact_email, phone: s.phone,
          terms: s.payment_terms, owed: num(s.balance_owed),
          products: (s.products || []).length,
        })),
        purchaseOrders: rows(pos).map(p => ({
          id: p.po_number, _uuid: p.id, supplier: p.suppliers?.name || '—',
          date: p.order_date, expected: p.expected_date, status: p.status,
          items: (p.purchase_order_items || []).map(i =>
            ({ name: i.product_name, qty: i.qty, cost: num(i.unit_cost) })),
        })),
        adjustments: rows(adjustments).map(a => ({
          id: a.id, product: a.products?.name || '—', qty: a.qty_change,
          reason: a.reason, by: a.adjusted_by, date: (a.created_at || '').slice(0, 10),
        })),
        accounts: rows(accounts).map(a => ({
          id: a.account_number, name: a.name, type: a.type, cat: a.category,
          dr: dr[a.account_number] || 0, cr: cr[a.account_number] || 0,
        })),
        journal: rows(journal).map(e => ({
          id: e.entry_number, date: e.entry_date, desc: e.description,
          da: e.debit_account, ca: e.credit_account,
          amount: num(e.amount), ref: e.reference || '',
        })),
        bankLines: rows(bankLines).map(b => ({
          id: b.id, date: b.line_date, desc: b.description,
          amount: num(b.amount), type: b.direction, matched: b.matched,
        })),
        bookLedger: rows(journal).map(e => ({
          id: e.id, date: e.entry_date, desc: e.description,
          amount: num(e.amount), type: 'DR', matched: false,
        })),
        estimates: rows(estimates).map(e => ({
          id: e.estimate_number, _uuid: e.id, client: e.client_name,
          av: initials(e.client_name), date: e.issue_date,
          expires: e.expiry_date, status: e.status,
          items: (e.estimate_items || []).map(i => ({ desc: i.description, rate: num(i.rate) })),
        })),
        bills: rows(bills).map(b => ({
          id: b.bill_number, _uuid: b.id, vendor: b.vendor_name,
          date: b.bill_date, due: b.due_date, amount: num(b.amount),
          status: b.status === 'pending' && new Date(b.due_date) < new Date() ? 'overdue' : b.status,
          cat: b.category,
        })),
        invoices: rows(invoices).map(i => {
          const items = (i.invoice_items || []).length
            ? i.invoice_items.map(x => ({ desc: x.description, qty: x.qty || 1, rate: num(x.rate) }))
            : [{ desc: 'Services', qty: 1, rate: Math.round(num(i.total) / 1.15 * 100) / 100 }]
          return {
            id: i.invoice_number, _uuid: i.id, client: i.client_name,
            av: initials(i.client_name), date: i.issue_date, due: i.due_date,
            status: i.status, items, taxPct: 15, email: '', address: '',
            payments: (i.invoice_payments || []).map(p => ({
              id: p.id, date: p.paid_on, amount: num(p.amount),
              method: p.method, ref: p.reference,
            })),
          }
        }),
        transactions: rows(txns).map(t => ({
          id: 'TXN-' + String(t.id).slice(0, 6).toUpperCase(),
          date: new Date(t.created_at).toLocaleDateString('en-ZA'),
          client: t.clients?.name || '—', amount: num(t.amount),
          fee: num(t.platform_fee), net: num(t.net_amount),
          method: t.payment_method, status: t.status,
        })),
        packages: rows(packages).map(p => ({
          id: p.id, name: p.name, type: p.type, price: num(p.price),
          includes: p.includes_description,
          sold: (p.package_sales || []).length,
          active: (p.package_sales || []).filter(s => s.status === 'active').length,
        })),
        waitlist: rows(waitlist).map(w => ({
          id: w.id, client: w.client_name, av: initials(w.client_name),
          service: w.services?.name || '—', pref: w.staff_preference,
          dates: w.availability_note, added: 'recently',
        })),
        agedAR: Object.values(buckets),
        businesses: rows(businesses).map(b => ({
          id: b.id, name: b.name, plan: b.plan, status: b.status,
          staff: (b.business_staff || []).length, rev: 0, com: num(b.mrr),
        })),
        // bulk import — used by the Import Data screen
        importRows: async (table, records) => {
          if (!bid) throw new Error('No business selected')
          const stamped = records.map(r => ({ ...r, business_id: bid }))
          let done = 0
          for (let i = 0; i < stamped.length; i += 100) {
            const batch = stamped.slice(i, i + 100)
            const { error } = await supabase.from(table).insert(batch)
            if (error) throw new Error(`Row ${i + 1}: ${error.message}`)
            done += batch.length
          }
          return { count: done }
        },
        // saves a payment against an invoice, then refreshes
        addInvoicePayment: async (invoiceUuid, pay) => {
          const { error } = await supabase.from('invoice_payments').insert({
            business_id: bid, invoice_id: invoiceUuid, paid_on: pay.date,
            amount: pay.amount, method: pay.method, reference: pay.ref,
          })
          if (error) throw error
        },
        // photo upload — writes to the 'treatment-photos' storage bucket
        uploadPhoto: async (file, clientId, treatmentId) => {
          const ext = (file.name.split('.').pop() || 'jpg').toLowerCase()
          const path = `${bid}/${clientId}/${treatmentId}-${Date.now()}.${ext}`
          const { error: upErr } = await supabase.storage
            .from('treatment-photos').upload(path, file, { upsert: false })
          if (upErr) throw upErr
          await supabase.from('treatment_photos').insert({
            business_id: bid, client_id: clientId, storage_path: path,
          })
          const { data: pub } = supabase.storage.from('treatment-photos').getPublicUrl(path)
          return pub.publicUrl
        },
        reload,
        bookServices: svc,
        bookStaff: [{ id: 0, name: 'No preference', role: 'First available', av: '?' }, ...stf],
        conversations: [],
      })
      if (failed.length) console.warn('[FlowDesk] tables that failed to load:', failed.join(', '))
    } catch (e) {
      console.error(e); setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [business?.id, isPlatformOwner])

  useEffect(() => { reload() }, [reload])

  if (loading) return <Splash text="Loading your data…" />
  if (error) return <Splash text={'Could not load data: ' + error} retry={reload} />

  // data === null → demo mode (context default kicks in)
  return <DataCtx.Provider value={data}>{children}</DataCtx.Provider>
}

function Splash({ text, retry }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 16,
      background: '#f5f5f5', fontFamily: 'system-ui, sans-serif',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '3px solid #fce7f3', borderTopColor: '#ec4899',
        animation: 'fdspin 1s linear infinite',
      }} />
      <div style={{ fontSize: 14, color: '#6b7280' }}>{text}</div>
      {retry && (
        <button onClick={retry} style={{
          padding: '10px 20px', borderRadius: 8, border: 'none',
          background: '#ec4899', color: '#fff', fontWeight: 700, cursor: 'pointer',
        }}>Try again</button>
      )}
      <style>{'@keyframes fdspin{to{transform:rotate(360deg)}}'}</style>
    </div>
  )
}

/* ---------- Login screen + app gate ---------- */
const P = '#ec4899'

function LoginPage() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function submit(e) {
    e.preventDefault()
    setErr(''); setBusy(true)
    const { error } = await signIn(email, password)
    if (error) setErr(error.message)
    setBusy(false)
  }

  const input = {
    width: '100%', padding: 12, fontSize: 16, boxSizing: 'border-box',
    border: '1px solid #e0e0e0', borderRadius: 8, outline: 'none',
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#f5f5f5', padding: 20,
      fontFamily: "-apple-system, 'Segoe UI', sans-serif",
    }}>
      <form onSubmit={submit} style={{
        background: '#fff', borderRadius: 14, padding: 40,
        width: '100%', maxWidth: 400, boxShadow: '0 4px 20px rgba(0,0,0,.08)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, margin: '0 auto 16px',
            background: `linear-gradient(135deg,${P},#f472b6)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#fff', fontWeight: 900, fontSize: 28 }}>F</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1f2937', margin: 0 }}>
            Sign in to FlowDesk
          </h1>
        </div>

        {err && (
          <div style={{
            background: '#fee2e2', border: '1px solid #ef4444', color: '#b91c1c',
            borderRadius: 8, padding: 12, marginBottom: 18, fontSize: 13,
          }}>{err}</div>
        )}

        <label style={{ fontSize: 13, fontWeight: 600, color: '#1f2937' }}>Email</label>
        <input type="email" value={email} required autoComplete="email"
          onChange={e => setEmail(e.target.value)}
          style={{ ...input, margin: '6px 0 16px' }} />

        <label style={{ fontSize: 13, fontWeight: 600, color: '#1f2937' }}>Password</label>
        <input type="password" value={password} required autoComplete="current-password"
          onChange={e => setPassword(e.target.value)}
          style={{ ...input, margin: '6px 0 24px' }} />

        <button type="submit" disabled={busy} style={{
          width: '100%', padding: 13, borderRadius: 8, border: 'none',
          background: busy ? '#9ca3af' : P, color: '#fff',
          fontSize: 15, fontWeight: 700, cursor: busy ? 'default' : 'pointer',
        }}>{busy ? 'Signing in…' : 'Sign In'}</button>
      </form>
    </div>
  )
}

function Gate() {
  const { user, loading, isConfigured } = useAuth()

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: '#f5f5f5',
        color: '#6b7280', fontFamily: 'system-ui, sans-serif',
      }}>Loading…</div>
    )
  }

  // No Supabase keys yet → run the demo so the app is never blank
  if (!isConfigured) return <FlowDesk />

  if (!user) return <LoginPage />

  return <DataProvider><FlowDesk /></DataProvider>
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider><Gate /></AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
)