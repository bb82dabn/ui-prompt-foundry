import React from 'react';
import type { PreviewStyleVars } from '../../types';
import { imageStyle, seedData, type SeedImagePack } from './previewSeedData';

// ─── Shared Preview Primitives ────────────────────────────────────────────────

function PLabel({ children, v }: { children: React.ReactNode; v: PreviewStyleVars }) {
  return (
    <div
      style={{
        fontSize: 9,
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: v.muted,
        marginBottom: 4,
      }}
    >
      {children}
    </div>
  );
}

function PBox({
  children,
  v,
  style,
}: {
  children?: React.ReactNode;
  v: PreviewStyleVars;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: v.surface,
        border: `1px solid ${v.border}`,
        borderRadius: v.radius,
        boxShadow: v.shadow,
        padding: '8px 10px',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function PButton({
  children,
  v,
  primary,
}: {
  children: React.ReactNode;
  v: PreviewStyleVars;
  primary?: boolean;
}) {
  return (
    <div
      style={{
        display: 'inline-block',
        background: primary ? v.accent : 'transparent',
        color: primary ? v.accentText : v.text,
        border: `1px solid ${primary ? v.accent : v.border}`,
        borderRadius: v.radius,
        padding: '4px 10px',
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}

function PBar({
  width,
  v,
  color,
}: {
  width: string;
  v: PreviewStyleVars;
  color?: string;
}) {
  return (
    <div
      style={{
        height: 6,
        background: v.border,
        borderRadius: 99,
        overflow: 'hidden',
        marginBottom: 3,
      }}
    >
      <div
        style={{
          height: '100%',
          width,
          background: color || v.accent,
          borderRadius: 99,
        }}
      />
    </div>
  );
}

function PLine({
  w,
  v,
  h = 7,
}: {
  w: string;
  v: PreviewStyleVars;
  h?: number;
}) {
  return (
    <div
      style={{
        height: h,
        width: w,
        background: v.border,
        borderRadius: 3,
        marginBottom: 4,
      }}
    />
  );
}

function PPhoto({
  pack,
  index = 0,
  v,
  style,
  overlay,
  children,
}: {
  pack: SeedImagePack;
  index?: number;
  v: PreviewStyleVars;
  style?: React.CSSProperties;
  overlay?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={{
        ...imageStyle(pack, index, overlay),
        backgroundColor: v.border,
        border: `1px solid ${v.border}`,
        borderRadius: v.radius,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function PText({
  children,
  v,
  size = 12,
  weight = 400,
  color,
  style,
}: {
  children: React.ReactNode;
  v: PreviewStyleVars;
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ fontSize: size, fontWeight: weight, color: color || v.text, lineHeight: 1.4, ...style }}>
      {children}
    </div>
  );
}

function PSidebarItem({
  label,
  active,
  v,
}: {
  label: string;
  active?: boolean;
  v: PreviewStyleVars;
}) {
  return (
    <div
      style={{
        padding: '5px 8px',
        borderRadius: parseInt(v.radius) - 2 + 'px',
        background: active ? v.accent + '18' : 'transparent',
        color: active ? v.accent : v.muted,
        fontSize: 11,
        fontWeight: active ? 600 : 400,
        marginBottom: 2,
      }}
    >
      {label}
    </div>
  );
}

function PMetricCard({
  label,
  value,
  delta,
  positive,
  v,
}: {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  v: PreviewStyleVars;
}) {
  return (
    <PBox v={v} style={{ flex: 1 }}>
      <PText v={v} size={9} color={v.muted} style={{ marginBottom: 4, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {label}
      </PText>
      <PText v={v} size={18} weight={700} style={{ marginBottom: 3, fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </PText>
      <PText v={v} size={10} color={positive ? '#16a34a' : '#dc2626'}>
        {delta}
      </PText>
    </PBox>
  );
}

// ─── Dashboard Template ───────────────────────────────────────────────────────

export function DashboardTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif', fontSize: 12, color: v.text }}>
      {/* Sidebar */}
      <div style={{ width: 120, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10, flexShrink: 0 }}>
        <PText v={v} size={11} weight={700} style={{ marginBottom: 12 }}>Northstar</PText>
        <PSidebarItem label="Dashboard" active v={v} />
        <PSidebarItem label="Analytics" v={v} />
        <PSidebarItem label="Users" v={v} />
        <PSidebarItem label="Settings" v={v} />
      </div>
      {/* Main */}
      <div style={{ flex: 1, padding: 12, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <PText v={v} size={14} weight={700}>Overview</PText>
          <div style={{ display: 'flex', gap: 6 }}>
            <PButton v={v}>Filter</PButton>
            <PButton v={v} primary>+ New</PButton>
          </div>
        </div>
        {/* Metrics */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {seedData.metrics.map((m, i) => (
            <PMetricCard key={m.label} label={m.label} value={m.value} delta={m.delta} positive={i !== 2} v={v} />
          ))}
        </div>
        {/* Chart placeholder */}
        <PBox v={v} style={{ marginBottom: 12, height: 80 }}>
          <PLabel v={v}>Monthly Revenue</PLabel>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 52 }}>
            {[40, 55, 48, 62, 58, 72, 68, 80, 75, 88, 82, 95].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 11 ? v.accent : v.accent + '55', borderRadius: '2px 2px 0 0' }} />
            ))}
          </div>
        </PBox>
        {/* Table */}
        <PBox v={v} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', padding: '6px 10px', borderBottom: `1px solid ${v.border}`, background: v.bg }}>
            {['User', 'Plan', 'Status', 'MRR'].map((h) => (
              <div key={h} style={{ flex: h === 'User' ? 2 : 1, fontSize: 9, fontWeight: 600, color: v.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</div>
            ))}
          </div>
          {[
            ['Maya Chen', 'Growth', 'Active', '$849'],
            ['Jon Bell', 'Scale', 'Active', '$1,240'],
            ['Priya Shah', 'Starter', 'Trialing', '$0'],
          ].map(([name, plan, status, mrr]) => (
            <div key={name} style={{ display: 'flex', padding: '5px 10px', borderBottom: `1px solid ${v.border}` }}>
              <div style={{ flex: 2, fontSize: 11, color: v.text }}>{name}</div>
              <div style={{ flex: 1, fontSize: 11, color: v.muted }}>{plan}</div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 9, background: status === 'Active' ? '#dcfce7' : v.bg, color: status === 'Active' ? '#166534' : v.muted, padding: '1px 5px', borderRadius: 99, fontWeight: 600 }}>{status}</span>
              </div>
              <div style={{ flex: 1, fontSize: 11, fontWeight: 600, color: v.text }}>{mrr}</div>
            </div>
          ))}
        </PBox>
      </div>
    </div>
  );
}

// ─── Landing Page Template ────────────────────────────────────────────────────

export function LandingTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ background: v.bg, fontFamily: 'system-ui, sans-serif', height: '100%', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 24px', borderBottom: `1px solid ${v.border}`, background: v.surface }}>
        <PText v={v} size={13} weight={700}>Atlas Studio</PText>
        <div style={{ display: 'flex', gap: 12 }}>
          {['Features', 'Pricing', 'Docs'].map((l) => (
            <PText key={l} v={v} size={11} color={v.muted}>{l}</PText>
          ))}
        </div>
        <PButton v={v} primary>Get Started</PButton>
      </div>
      {/* Hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 16, alignItems: 'center', padding: '20px 24px 14px' }}>
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, color: v.accent, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Launch-ready website template</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: v.text, lineHeight: 1.25, marginBottom: 10, letterSpacing: '-0.02em' }}>
            Build a sharper<br />client-facing site
          </div>
          <div style={{ fontSize: 12, color: v.muted, marginBottom: 14, maxWidth: 230 }}>
            A polished homepage with real service sections, proof, imagery, and a clear conversion path.
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <PButton v={v} primary>Start Project</PButton>
            <PButton v={v}>View Work</PButton>
          </div>
        </div>
        <PPhoto pack="agency" index={0} v={v} style={{ height: 122, boxShadow: v.shadow }} overlay="linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.18))" />
      </div>
      {/* Features */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px' }}>
        {['Strategy Sprint', 'Design System', 'Launch Support'].map((f, i) => (
          <PBox key={f} v={v} style={{ flex: 1 }}>
            <PPhoto pack="portfolio" index={i} v={v} style={{ height: 28, marginBottom: 6 }} overlay="linear-gradient(rgba(0,0,0,0.08), rgba(0,0,0,0.08))" />
            <PText v={v} size={10} weight={600} style={{ marginBottom: 3 }}>{f}</PText>
            <PText v={v} size={9} color={v.muted}>Real sections, states, and responsive details.</PText>
          </PBox>
        ))}
      </div>
    </div>
  );
}

// ─── Admin Table Template ─────────────────────────────────────────────────────

export function AdminTableTemplate({ v }: { v: PreviewStyleVars }) {
  const rows = [
    { name: 'Alice Chen', email: 'alice@co.com', role: 'Admin', status: 'Active' },
    { name: 'Bob Kim', email: 'bob@co.com', role: 'Editor', status: 'Active' },
    { name: 'Carol Wu', email: 'carol@co.com', role: 'Viewer', status: 'Suspended' },
    { name: 'Dan Park', email: 'dan@co.com', role: 'Editor', status: 'Pending' },
  ];
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: 110, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={11} weight={700} style={{ marginBottom: 10 }}>Admin</PText>
        {['Users', 'Roles', 'Audit Log', 'Settings'].map((l, i) => (
          <PSidebarItem key={l} label={l} active={i === 0} v={v} />
        ))}
      </div>
      <div style={{ flex: 1, padding: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <PText v={v} size={13} weight={700}>Users</PText>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ height: 24, width: 120, background: v.surface, border: `1px solid ${v.border}`, borderRadius: v.radius, display: 'flex', alignItems: 'center', padding: '0 8px' }}>
              <PText v={v} size={10} color={v.muted}>Search users...</PText>
            </div>
            <PButton v={v} primary>+ Invite</PButton>
          </div>
        </div>
        <PBox v={v} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', padding: '6px 10px', borderBottom: `1px solid ${v.border}`, background: v.bg }}>
            {['Name', 'Email', 'Role', 'Status', ''].map((h, i) => (
              <div key={i} style={{ flex: i === 1 ? 2 : 1, fontSize: 9, fontWeight: 600, color: v.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</div>
            ))}
          </div>
          {rows.map((r) => (
            <div key={r.name} style={{ display: 'flex', padding: '5px 10px', borderBottom: `1px solid ${v.border}`, alignItems: 'center' }}>
              <div style={{ flex: 1, fontSize: 11, fontWeight: 600, color: v.text }}>{r.name}</div>
              <div style={{ flex: 2, fontSize: 10, color: v.muted }}>{r.email}</div>
              <div style={{ flex: 1, fontSize: 10, color: v.muted }}>{r.role}</div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 9, background: r.status === 'Active' ? '#dcfce7' : r.status === 'Suspended' ? '#fee2e2' : v.bg, color: r.status === 'Active' ? '#166534' : r.status === 'Suspended' ? '#991b1b' : v.muted, padding: '1px 5px', borderRadius: 99, fontWeight: 600 }}>{r.status}</span>
              </div>
              <div style={{ flex: 1, display: 'flex', gap: 4 }}>
                <PButton v={v}>Edit</PButton>
              </div>
            </div>
          ))}
        </PBox>
      </div>
    </div>
  );
}

// ─── Form Flow Template ───────────────────────────────────────────────────────

export function FormFlowTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ background: v.bg, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '16px 0', fontFamily: 'system-ui, sans-serif', height: '100%' }}>
      <div style={{ width: 280 }}>
        <PText v={v} size={16} weight={700} style={{ marginBottom: 4, textAlign: 'center' }}>Create Account</PText>
        <PText v={v} size={11} color={v.muted} style={{ marginBottom: 16, textAlign: 'center' }}>Set up your workspace in 2 minutes</PText>
        {/* Progress */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ flex: 1, height: 3, background: s <= 1 ? v.accent : v.border, borderRadius: 99 }} />
          ))}
        </div>
        <PBox v={v}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Full Name', placeholder: 'Alice Chen' },
              { label: 'Work Email', placeholder: 'alice@company.com' },
              { label: 'Password', placeholder: '••••••••' },
            ].map((f) => (
              <div key={f.label}>
                <PText v={v} size={10} weight={600} style={{ marginBottom: 3 }}>{f.label}</PText>
                <div style={{ height: 28, background: v.bg, border: `1px solid ${v.border}`, borderRadius: v.radius, padding: '0 8px', display: 'flex', alignItems: 'center' }}>
                  <PText v={v} size={11} color={v.muted}>{f.placeholder}</PText>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 4 }}>
              <PButton v={v} primary>Continue</PButton>
            </div>
          </div>
        </PBox>
        <PText v={v} size={10} color={v.muted} style={{ textAlign: 'center', marginTop: 10 }}>Already have an account? Sign in</PText>
      </div>
    </div>
  );
}

// ─── Mobile App Template ──────────────────────────────────────────────────────

export function MobileAppTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ background: v.bg, height: '100%', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
      {/* Status bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 14px', fontSize: 9, color: v.muted }}>
        <span>9:41</span><span>●●●</span>
      </div>
      {/* Header */}
      <div style={{ padding: '8px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <PText v={v} size={16} weight={700}>Home</PText>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: v.accent + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PText v={v} size={12} color={v.accent} weight={700}>A</PText>
        </div>
      </div>
      {/* Hero card */}
      <PPhoto pack="fitness" index={1} v={v} style={{ margin: '0 14px 12px', borderRadius: parseInt(v.radius) * 2 + 'px', padding: '14px 14px' }} overlay={`linear-gradient(90deg, ${v.accent}ee, ${v.accent}88)`}>
        <PText v={v} size={10} color={v.accentText + 'aa'} style={{ marginBottom: 4 }}>Your Progress</PText>
        <PText v={v} size={22} weight={800} color={v.accentText} style={{ marginBottom: 6 }}>72%</PText>
        <PBar width="72%" v={v} color={v.accentText + '55'} />
      </PPhoto>
      {/* Items */}
      {['Workout Log', 'Nutrition', 'Sleep'].map((item, i) => (
        <div key={item} style={{ display: 'flex', alignItems: 'center', padding: '9px 14px', borderBottom: `1px solid ${v.border}` }}>
          <div style={{ width: 30, height: 30, background: v.accent + '18', borderRadius: parseInt(v.radius) + 'px', marginRight: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PText v={v} size={13} color={v.accent}>{['⚡', '🥦', '😴'][i]}</PText>
          </div>
          <div style={{ flex: 1 }}>
            <PText v={v} size={12} weight={600}>{item}</PText>
            <PText v={v} size={10} color={v.muted}>Updated today</PText>
          </div>
          <PText v={v} size={12} color={v.muted}>›</PText>
        </div>
      ))}
      {/* Bottom nav */}
      <div style={{ marginTop: 'auto', display: 'flex', borderTop: `1px solid ${v.border}`, background: v.surface }}>
        {['Home', 'Discover', 'Progress', 'Profile'].map((tab, i) => (
          <div key={tab} style={{ flex: 1, textAlign: 'center', padding: '8px 0' }}>
            <div style={{ width: 18, height: 3, background: i === 0 ? v.accent : 'transparent', borderRadius: 99, margin: '0 auto 3px' }} />
            <PText v={v} size={9} weight={i === 0 ? 600 : 400} color={i === 0 ? v.accent : v.muted}>{tab}</PText>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Finance Dashboard Template ───────────────────────────────────────────────

export function FinanceDashboardTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif', fontSize: 12 }}>
      <div style={{ width: 110, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={11} weight={700} style={{ marginBottom: 12 }}>FinanceOS</PText>
        {['Portfolio', 'Markets', 'Watchlist', 'Reports', 'Settings'].map((l, i) => (
          <PSidebarItem key={l} label={l} active={i === 0} v={v} />
        ))}
      </div>
      <div style={{ flex: 1, padding: 12 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[
            { label: 'Total Value', value: '$284,910', delta: '+$3,420', pos: true },
            { label: 'Day P&L', value: '+$1,203', delta: '+0.43%', pos: true },
            { label: 'Cash', value: '$18,430', delta: '—', pos: true },
          ].map((m) => (
            <PMetricCard key={m.label} {...m} positive={m.pos} v={v} />
          ))}
        </div>
        {/* Area chart */}
        <PBox v={v} style={{ marginBottom: 12, height: 90 }}>
          <PLabel v={v}>Portfolio Value — 30d</PLabel>
          <svg width="100%" height="60">
            <defs>
              <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={v.accent} stopOpacity="0.3" />
                <stop offset="100%" stopColor={v.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,40 C20,38 40,35 60,32 C80,28 100,30 120,25 C140,20 160,18 180,15 C200,12 220,10 240,8 L240,60 L0,60 Z" fill="url(#fg)" />
            <path d="M0,40 C20,38 40,35 60,32 C80,28 100,30 120,25 C140,20 160,18 180,15 C200,12 220,10 240,8" fill="none" stroke={v.accent} strokeWidth="1.5" />
          </svg>
        </PBox>
        {/* Holdings table */}
        <PBox v={v} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', padding: '5px 10px', borderBottom: `1px solid ${v.border}`, background: v.bg }}>
            {['Asset', 'Price', '24h', 'Allocation'].map((h) => (
              <div key={h} style={{ flex: 1, fontSize: 9, fontWeight: 600, color: v.muted, textTransform: 'uppercase' }}>{h}</div>
            ))}
          </div>
          {[
            ['AAPL', '$189.43', '+1.2%', '32%', true],
            ['MSFT', '$412.12', '+0.8%', '28%', true],
            ['NVDA', '$875.20', '-2.1%', '22%', false],
          ].map(([a, p, d, al, pos]) => (
            <div key={a as string} style={{ display: 'flex', padding: '5px 10px', borderBottom: `1px solid ${v.border}`, alignItems: 'center' }}>
              <div style={{ flex: 1, fontSize: 11, fontWeight: 600 }}>{a as string}</div>
              <div style={{ flex: 1, fontSize: 11, fontVariantNumeric: 'tabular-nums' }}>{p as string}</div>
              <div style={{ flex: 1, fontSize: 11, color: pos ? '#16a34a' : '#dc2626', fontWeight: 600 }}>{d as string}</div>
              <div style={{ flex: 1 }}>
                <PBar width={al as string} v={v} />
                <PText v={v} size={9} color={v.muted}>{al as string}</PText>
              </div>
            </div>
          ))}
        </PBox>
      </div>
    </div>
  );
}

// ─── E-Commerce Template ──────────────────────────────────────────────────────

export function EcommerceTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ background: v.bg, fontFamily: 'system-ui, sans-serif', height: '100%', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', borderBottom: `1px solid ${v.border}`, background: v.surface }}>
        <PText v={v} size={12} weight={700}>Field Supply</PText>
        <div style={{ display: 'flex', gap: 10 }}>
          {['New', 'Women', 'Men', 'Sale'].map((l) => (
            <PText key={l} v={v} size={10} color={v.muted}>{l}</PText>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <PText v={v} size={10} color={v.muted}>Search</PText>
          <PText v={v} size={10} color={v.accent} weight={600}>Cart (2)</PText>
        </div>
      </div>
      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, padding: 12 }}>
        {seedData.products.map((p, i) => (
          <div key={p.name}>
            <PPhoto pack="ecommerce" index={i} v={v} style={{ aspectRatio: '3/4', marginBottom: 5, position: 'relative' }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.10))">
              {p.badge && (
                <div style={{ position: 'absolute', top: 5, left: 5, background: p.badge === 'Sale' ? '#dc2626' : v.accent, color: '#fff', fontSize: 8, fontWeight: 700, padding: '2px 5px', borderRadius: 3 }}>{p.badge}</div>
              )}
            </PPhoto>
            <PText v={v} size={10} weight={600} style={{ marginBottom: 1 }}>{p.name}</PText>
            <PText v={v} size={10} color={v.muted}>{p.price}</PText>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Social Feed Template ─────────────────────────────────────────────────────

export function SocialFeedTemplate({ v }: { v: PreviewStyleVars }) {
  const posts = seedData.posts;
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: 110, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={12} weight={700} style={{ marginBottom: 12 }}>Social</PText>
        {['Home', 'Explore', 'Notifications', 'Profile'].map((l, i) => (
          <PSidebarItem key={l} label={l} active={i === 0} v={v} />
        ))}
      </div>
      <div style={{ flex: 1, maxWidth: 300 }}>
        <div style={{ padding: '10px 12px', borderBottom: `1px solid ${v.border}` }}>
          <div style={{ height: 32, background: v.surface, border: `1px solid ${v.border}`, borderRadius: 99, display: 'flex', alignItems: 'center', padding: '0 12px' }}>
            <PText v={v} size={11} color={v.muted}>What's happening?</PText>
          </div>
        </div>
        {posts.map((p, i) => (
          <div key={p.user} style={{ padding: '10px 12px', borderBottom: `1px solid ${v.border}` }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 5 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: v.accent + '33', flexShrink: 0 }} />
              <div>
                <PText v={v} size={11} weight={700}>{p.user}</PText>
                <PText v={v} size={10} color={v.muted}>{p.handle} · {['2m', '18m', '1h'][i]}</PText>
              </div>
            </div>
            <PText v={v} size={11} color={v.text} style={{ lineHeight: 1.5 }}>{p.content}</PText>
            {i === 0 && <PPhoto pack="portfolio" index={1} v={v} style={{ height: 62, marginTop: 7 }} overlay="linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.10))" />}
            <div style={{ display: 'flex', gap: 12, marginTop: 7 }}>
              {['Reply', 'Repost', 'Like'].map((a) => (
                <PText key={a} v={v} size={10} color={v.muted}>{a}</PText>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Chat App Template ────────────────────────────────────────────────────────

export function ChatAppTemplate({ v }: { v: PreviewStyleVars }) {
  const messages = [
    { from: 'Alice', text: 'Hey, can you review the new designs?', mine: false },
    { from: 'Me', text: 'Sure! Sending feedback now.', mine: true },
    { from: 'Alice', text: 'Thanks, the spacing issue on mobile is the priority.', mine: false },
    { from: 'Me', text: 'On it. Fixed in the next commit.', mine: true },
  ];
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif' }}>
      {/* Channel list */}
      <div style={{ width: 110, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={11} weight={700} style={{ marginBottom: 10 }}>Workspace</PText>
        {['# general', '# design', '# dev', '# random'].map((c, i) => (
          <PSidebarItem key={c} label={c} active={i === 1} v={v} />
        ))}
        <div style={{ marginTop: 10, borderTop: `1px solid ${v.border}`, paddingTop: 8 }}>
          <PText v={v} size={9} color={v.muted} style={{ marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Direct</PText>
          {['Alice Chen', 'Bob Kim'].map((u) => (
            <PSidebarItem key={u} label={u} v={v} />
          ))}
        </div>
      </div>
      {/* Messages */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '8px 12px', borderBottom: `1px solid ${v.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <PText v={v} size={12} weight={700}># design</PText>
          <PText v={v} size={10} color={v.muted}>3 members</PText>
        </div>
        <div style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.mine ? 'flex-end' : 'flex-start', gap: 6 }}>
              {!m.mine && <div style={{ width: 24, height: 24, borderRadius: '50%', background: v.accent + '33', flexShrink: 0 }} />}
              <div style={{
                maxWidth: '70%',
                background: m.mine ? v.accent : v.surface,
                color: m.mine ? v.accentText : v.text,
                border: `1px solid ${m.mine ? v.accent : v.border}`,
                borderRadius: parseInt(v.radius) * 2 + 'px',
                padding: '6px 10px',
                fontSize: 11,
              }}>
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '8px 12px', borderTop: `1px solid ${v.border}` }}>
          <div style={{ height: 28, background: v.surface, border: `1px solid ${v.border}`, borderRadius: parseInt(v.radius) * 2 + 'px', display: 'flex', alignItems: 'center', padding: '0 10px', justifyContent: 'space-between' }}>
            <PText v={v} size={11} color={v.muted}>Message #design</PText>
            <PButton v={v} primary>Send</PButton>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Developer Tool Template ──────────────────────────────────────────────────

export function DeveloperToolTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'ui-monospace, monospace', fontSize: 11 }}>
      {/* File tree */}
      <div style={{ width: 120, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 8 }}>
        <PText v={v} size={10} weight={600} style={{ marginBottom: 8, fontFamily: 'system-ui, sans-serif' }}>Explorer</PText>
        {['src/', '  components/', '    Button.tsx', '    Input.tsx', '  pages/', '    index.tsx', 'package.json'].map((f, i) => (
          <div key={f} style={{ padding: '2px 0', fontSize: 10, color: i === 3 ? v.accent : v.muted, fontWeight: i === 3 ? 600 : 400 }}>{f}</div>
        ))}
      </div>
      {/* Editor */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', borderBottom: `1px solid ${v.border}`, background: v.surface }}>
          {['Button.tsx', 'Input.tsx'].map((t, i) => (
            <div key={t} style={{ padding: '5px 12px', fontSize: 10, borderRight: `1px solid ${v.border}`, background: i === 0 ? v.bg : v.surface, color: i === 0 ? v.text : v.muted, fontWeight: i === 0 ? 600 : 400 }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1, padding: '8px 12px', overflow: 'hidden' }}>
          {[
            { n: 1, code: 'import React from "react";', c: v.muted },
            { n: 2, code: '', c: v.muted },
            { n: 3, code: 'interface ButtonProps {', c: v.text },
            { n: 4, code: '  variant?: "primary" | "secondary";', c: v.text },
            { n: 5, code: '  children: React.ReactNode;', c: v.text },
            { n: 6, code: '}', c: v.text },
            { n: 7, code: '', c: v.muted },
            { n: 8, code: 'export function Button({', c: v.accent },
          ].map((l) => (
            <div key={l.n} style={{ display: 'flex', gap: 10, marginBottom: 2 }}>
              <span style={{ color: v.muted, width: 12, textAlign: 'right', flexShrink: 0 }}>{l.n}</span>
              <span style={{ color: l.c }}>{l.code}</span>
            </div>
          ))}
        </div>
        {/* Terminal */}
        <div style={{ height: 60, background: v.bg === '#0d0d12' ? '#000' : '#1a1a1a', borderTop: `1px solid ${v.border}`, padding: '6px 10px' }}>
          <PText v={v} size={9} color="#22c55e" style={{ fontFamily: 'monospace', marginBottom: 3 }}>$ npm run dev</PText>
          <PText v={v} size={9} color="#888" style={{ fontFamily: 'monospace' }}>VITE v5.0 ready in 342ms → http://localhost:5173</PText>
        </div>
      </div>
    </div>
  );
}

// ─── Media Rails Template ────────────────────────────────────────────────────

export function MediaRailsTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 16px', background: v.surface, borderBottom: `1px solid ${v.border}` }}>
        <PText v={v} size={13} weight={800} color={v.accent}>STREAM</PText>
        {['Home', 'Movies', 'Series', 'Live', 'Library'].map((item) => (
          <PText key={item} v={v} size={10} color={v.muted}>{item}</PText>
        ))}
      </div>
      <div style={{ padding: 16 }}>
        <PPhoto pack="video" index={0} v={v} style={{ height: 94, padding: 14, marginBottom: 14 }} overlay={`linear-gradient(90deg, ${v.bg}ee, ${v.bg}33)`}>
          <PText v={v} size={22} weight={800} style={{ marginBottom: 4 }}>Midnight Signal</PText>
          <PText v={v} size={11} color={v.muted} style={{ maxWidth: 230, marginBottom: 8 }}>A cinematic hero with clear play, save, and continue-watching actions.</PText>
          <PButton v={v} primary>Play Now</PButton>
        </PPhoto>
        {['Continue Watching', 'Creator Picks', 'New Releases'].map((row) => (
          <div key={row} style={{ marginBottom: 12 }}>
            <PText v={v} size={11} weight={700} style={{ marginBottom: 6 }}>{row}</PText>
            <div style={{ display: 'flex', gap: 8 }}>
              {seedData.videos.slice(0, 5).map((video, i) => (
                <div key={i} style={{ flex: 1 }}>
                  <PPhoto pack="video" index={i} v={v} style={{ aspectRatio: '16/9', marginBottom: 4, position: 'relative' }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.25))">
                    <span style={{ position: 'absolute', right: 4, bottom: 3, background: '#000', color: '#fff', fontSize: 8, padding: '1px 4px', borderRadius: 2 }}>{video.duration}</span>
                  </PPhoto>
                  <PText v={v} size={8} weight={700}>{video.title}</PText>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Game HUD Template ───────────────────────────────────────────────────────

export function GameHudTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ ...imageStyle('gaming', 0, `radial-gradient(circle at center, ${v.accent}33, ${v.bg}ee 62%)`), height: '100%', color: v.text, fontFamily: 'system-ui, sans-serif', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.22, backgroundImage: `linear-gradient(${v.border} 1px, transparent 1px), linear-gradient(90deg, ${v.border} 1px, transparent 1px)`, backgroundSize: '24px 24px' }} />
      <PBox v={v} style={{ position: 'absolute', top: 10, left: 10, width: 130, background: v.surface + 'dd' }}>
        <PLabel v={v}>Pilot Status</PLabel>
        <PBar width="84%" v={v} color="#22c55e" />
        <PBar width="47%" v={v} color={v.accent} />
      </PBox>
      <PBox v={v} style={{ position: 'absolute', top: 10, right: 10, width: 104, height: 78, background: v.surface + 'dd' }}>
        <PLabel v={v}>Minimap</PLabel>
        <div style={{ position: 'relative', height: 46, border: `1px solid ${v.border}`, borderRadius: v.radius }}>
          {[18, 42, 66].map((x, i) => (
            <div key={x} style={{ position: 'absolute', left: `${x}%`, top: `${20 + i * 18}%`, width: 5, height: 5, borderRadius: 99, background: i === 1 ? '#ef4444' : v.accent }} />
          ))}
        </div>
      </PBox>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 58, height: 58, marginLeft: -29, marginTop: -29, border: `1px solid ${v.accent}`, borderRadius: '50%', boxShadow: `0 0 18px ${v.accent}55` }} />
      <div style={{ position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
        {['Q', 'E', 'R', 'F', 'G'].map((key, i) => (
          <div key={key} style={{ width: 36, height: 36, borderRadius: v.radius, border: `1px solid ${i === 2 ? v.accent : v.border}`, background: v.surface + 'e8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: i === 2 ? v.accent : v.text }}>{key}</div>
        ))}
      </div>
      <PBox v={v} style={{ position: 'absolute', bottom: 10, right: 10, width: 120, background: v.surface + 'dd' }}>
        <PLabel v={v}>Objective</PLabel>
        <PText v={v} size={10}>Reach extraction</PText>
        <PText v={v} size={9} color={v.muted}>02:14 remaining</PText>
      </PBox>
    </div>
  );
}

// ─── Canvas / Map Template ───────────────────────────────────────────────────

export function CanvasMapTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${v.border} 1px, transparent 1px)`, backgroundSize: '18px 18px' }} />
      <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
        {['Select', 'Note', 'Shape', 'Link'].map((tool, i) => (
          <PButton key={tool} v={v} primary={i === 0}>{tool}</PButton>
        ))}
      </div>
      {[{ x: 34, y: 36, w: 95, label: 'Idea seed' }, { x: 56, y: 48, w: 120, label: 'Research cluster' }, { x: 42, y: 66, w: 108, label: 'Next action' }].map((n) => (
        <PBox key={n.label} v={v} style={{ position: 'absolute', left: `${n.x}%`, top: `${n.y}%`, width: n.w, transform: 'translate(-50%, -50%)', background: v.surface + 'f4' }}>
          <PText v={v} size={11} weight={700}>{n.label}</PText>
          <PLine w="70%" v={v} h={5} />
        </PBox>
      ))}
      <PBox v={v} style={{ position: 'absolute', right: 12, top: 54, width: 118 }}>
        <PLabel v={v}>Inspector</PLabel>
        <PLine w="90%" v={v} />
        <PLine w="65%" v={v} />
        <PButton v={v} primary>Apply</PButton>
      </PBox>
      <PBox v={v} style={{ position: 'absolute', right: 12, bottom: 12, width: 84, height: 56 }}>
        <PLabel v={v}>Minimap</PLabel>
        <div style={{ height: 26, background: v.accent + '22', borderRadius: 3 }} />
      </PBox>
    </div>
  );
}

// ─── Editorial / Wiki Template ───────────────────────────────────────────────

export function EditorialWikiTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, color: v.text, fontFamily: 'Georgia, serif', overflow: 'hidden' }}>
      <aside style={{ width: 94, padding: 12, borderRight: `1px solid ${v.border}`, background: v.surface }}>
        <PText v={v} size={10} weight={700} style={{ marginBottom: 8, fontFamily: 'system-ui, sans-serif' }}>Contents</PText>
        {['Overview', 'History', 'Examples', 'Notes'].map((item, i) => <PSidebarItem key={item} label={item} active={i === 0} v={v} />)}
      </aside>
      <main style={{ flex: 1, padding: '16px 18px', overflow: 'hidden' }}>
        <PText v={v} size={24} weight={800} style={{ marginBottom: 4, fontFamily: 'Georgia, serif' }}>Interface Design</PText>
        <PText v={v} size={12} color={v.muted} style={{ marginBottom: 12, fontFamily: 'system-ui, sans-serif' }}>A neutral, citation-first knowledge article layout.</PText>
        <PLine w="92%" v={v} h={8} />
        <PLine w="84%" v={v} h={8} />
        <PLine w="90%" v={v} h={8} />
        <PText v={v} size={16} weight={700} style={{ margin: '14px 0 8px', fontFamily: 'Georgia, serif' }}>History</PText>
        {[78, 95, 88, 64].map((w) => <PLine key={w} w={`${w}%`} v={v} h={7} />)}
      </main>
      <aside style={{ width: 116, padding: 12, borderLeft: `1px solid ${v.border}`, background: v.surface }}>
        <PBox v={v} style={{ padding: 8 }}>
          <PLabel v={v}>Infobox</PLabel>
          <PLine w="80%" v={v} />
          <PLine w="70%" v={v} />
          <PLine w="90%" v={v} />
        </PBox>
      </aside>
    </div>
  );
}

// ─── Education Template ──────────────────────────────────────────────────────

export function EducationTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: 126, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={12} weight={800} style={{ marginBottom: 10 }}>Course</PText>
        {['Intro', 'Lesson 1', 'Practice', 'Quiz', 'Review'].map((item, i) => <PSidebarItem key={item} label={item} active={i === 2} v={v} />)}
      </div>
      <div style={{ flex: 1, padding: 14 }}>
        <PPhoto pack="education" index={0} v={v} style={{ height: 54, marginBottom: 10 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.14))" />
        <PBox v={v} style={{ marginBottom: 12 }}>
          <PLabel v={v}>Progress</PLabel>
          <PBar width="64%" v={v} />
          <PText v={v} size={10} color={v.muted}>Lesson 3 of 7</PText>
        </PBox>
        <PText v={v} size={18} weight={800} style={{ marginBottom: 8 }}>Choose the correct answer</PText>
        {['Option A', 'Option B', 'Option C'].map((item, i) => (
          <div key={item} style={{ padding: '8px 10px', border: `1px solid ${i === 1 ? v.accent : v.border}`, background: i === 1 ? v.accent + '18' : v.surface, borderRadius: v.radius, marginBottom: 7, fontSize: 12, fontWeight: 600 }}>{item}</div>
        ))}
        <PButton v={v} primary>Check Answer</PButton>
      </div>
    </div>
  );
}

// ─── Booking Template ────────────────────────────────────────────────────────

export function BookingTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <PText v={v} size={17} weight={800}>Book a service</PText>
        <PButton v={v}>Help</PButton>
      </div>
      <PPhoto pack="spa" index={0} v={v} style={{ height: 58, marginBottom: 10 }} overlay="linear-gradient(rgba(0,0,0,0.12), rgba(0,0,0,0.20))" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 0.9fr', gap: 10 }}>
        <PBox v={v}>
          <PLabel v={v}>Service</PLabel>
          {['Signature Facial', 'Deep Tissue', 'Wellness Consult'].map((item, i) => (
            <div key={item} style={{ padding: '7px 8px', borderRadius: v.radius, background: i === 0 ? v.accent + '18' : 'transparent', color: i === 0 ? v.accent : v.text, fontSize: 11, fontWeight: 600 }}>{item}</div>
          ))}
        </PBox>
        <PBox v={v}>
          <PLabel v={v}>Available Times</PLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {['9:00', '10:30', '12:00', '1:30', '3:00', '4:30'].map((time, i) => (
              <div key={time} style={{ padding: '6px 4px', textAlign: 'center', borderRadius: v.radius, border: `1px solid ${i === 4 ? v.accent : v.border}`, fontSize: 10, fontWeight: 700 }}>{time}</div>
            ))}
          </div>
        </PBox>
        <PBox v={v}>
          <PLabel v={v}>Summary</PLabel>
          <PText v={v} size={12} weight={700}>Fri, May 10</PText>
          <PText v={v} size={10} color={v.muted} style={{ marginBottom: 10 }}>3:00 PM · 45 min</PText>
          <PButton v={v} primary>Confirm</PButton>
        </PBox>
      </div>
    </div>
  );
}

// ─── Portfolio Grid Template ─────────────────────────────────────────────────

export function PortfolioGridTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 18px', borderBottom: `1px solid ${v.border}`, background: v.surface }}>
        <PText v={v} size={13} weight={800}>Portfolio</PText>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Work', 'About', 'Contact'].map((x) => <PText key={x} v={v} size={10} color={v.muted}>{x}</PText>)}
        </div>
      </div>
      <div style={{ padding: 16 }}>
        <PText v={v} size={22} weight={800} style={{ marginBottom: 4 }}>Selected Work</PText>
        <PText v={v} size={11} color={v.muted} style={{ marginBottom: 12 }}>A responsive three-column project showcase.</PText>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          {['All', 'Branding', 'Web', 'Photo'].map((x, i) => <PButton key={x} v={v} primary={i === 0}>{x}</PButton>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 9 }}>
          {seedData.portfolioProjects.map((project, i) => (
            <div key={project.title}>
              <PPhoto pack="portfolio" index={i} v={v} style={{ aspectRatio: i % 2 === 0 ? '4/3' : '1/1', marginBottom: 5 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.08))" />
              <PText v={v} size={10} weight={700}>{project.title}</PText>
              <PText v={v} size={9} color={v.muted}>{project.type}</PText>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Restaurant Menu Template ────────────────────────────────────────────────

export function RestaurantMenuTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <PPhoto pack="restaurant" index={0} v={v} style={{ height: 82, borderRadius: 0, borderLeft: 0, borderRight: 0, borderTop: 0, padding: '14px 18px' }} overlay={`linear-gradient(90deg, ${v.bg}ee, ${v.bg}44)`}>
        <PText v={v} size={22} weight={800}>The Hearth Room</PText>
        <PText v={v} size={11} color={v.muted}>Seasonal menu · Open 5-10 PM</PText>
      </PPhoto>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', gap: 12, padding: 14 }}>
        <div>
          {['Starters', 'Mains'].map((section, sectionIndex) => (
            <div key={section} style={{ marginBottom: 10 }}>
              <PText v={v} size={12} weight={800} style={{ marginBottom: 5 }}>{section}</PText>
              {seedData.menuItems.slice(sectionIndex * 2, sectionIndex * 2 + 2).map((item) => (
                <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: `1px solid ${v.border}` }}>
                  <div><PText v={v} size={11} weight={600}>{item.name} {item.tag && <span style={{ color: v.accent }}>· {item.tag}</span>}</PText><PText v={v} size={9} color={v.muted}>{item.desc}</PText></div>
                  <PText v={v} size={11} weight={700}>{item.price}</PText>
                </div>
              ))}
            </div>
          ))}
        </div>
        <PBox v={v}>
          <PLabel v={v}>Reserve</PLabel>
          <PText v={v} size={12} weight={700}>Tonight</PText>
          <PText v={v} size={10} color={v.muted} style={{ marginBottom: 10 }}>2 guests · 7:30 PM</PText>
          <PButton v={v} primary>Book Table</PButton>
        </PBox>
      </div>
    </div>
  );
}

// ─── Real Estate Listings Template ───────────────────────────────────────────

export function RealEstateListingsTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <div style={{ padding: 12, borderBottom: `1px solid ${v.border}`, background: v.surface }}>
        <div style={{ height: 30, border: `1px solid ${v.border}`, borderRadius: 999, display: 'flex', alignItems: 'center', padding: '0 12px', justifyContent: 'space-between' }}>
          <PText v={v} size={11} color={v.muted}>Search city, neighborhood, or ZIP</PText>
          <PButton v={v} primary>Search</PButton>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', height: 'calc(100% - 55px)' }}>
        <div style={{ padding: 12, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {['Price', 'Beds', 'Type', 'More'].map((x) => <PButton key={x} v={v}>{x}</PButton>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {seedData.properties.map((property, i) => (
              <PBox key={property.address} v={v} style={{ padding: 0, overflow: 'hidden' }}>
                <PPhoto pack="realEstate" index={i} v={v} style={{ height: 54, border: 0, borderRadius: 0 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.08))" />
                <div style={{ padding: 8 }}>
                  <PText v={v} size={12} weight={800}>{property.price}</PText>
                  <PText v={v} size={9} color={v.muted}>{property.address}</PText>
                  <PText v={v} size={8} color={v.muted}>{property.meta}</PText>
                </div>
              </PBox>
            ))}
          </div>
        </div>
        <div style={{ background: v.accent + '18', borderLeft: `1px solid ${v.border}`, position: 'relative' }}>
          {[22, 46, 68].map((x, i) => <div key={x} style={{ position: 'absolute', left: `${x}%`, top: `${28 + i * 18}%`, width: 12, height: 12, borderRadius: 99, background: v.accent, border: `2px solid ${v.surface}` }} />)}
        </div>
      </div>
    </div>
  );
}

// ─── Coming Soon Template ────────────────────────────────────────────────────

export function ComingSoonTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ ...imageStyle('product', 1, `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.78))`), height: '100%', color: v.text, fontFamily: 'system-ui, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 20 }}>
      <div style={{ maxWidth: 300 }}>
        <PText v={v} size={10} weight={800} color={v.accent} style={{ letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Launching Soon</PText>
        <PText v={v} size={28} weight={900} style={{ marginBottom: 8 }}>Something useful is almost here</PText>
        <PText v={v} size={12} color={v.muted} style={{ marginBottom: 14 }}>Join the waitlist and get the first invite.</PText>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 12 }}>
          {['14', '08', '32'].map((n, i) => <PBox key={i} v={v} style={{ width: 52 }}><PText v={v} size={18} weight={800}>{n}</PText><PText v={v} size={8} color={v.muted}>{['DAYS', 'HRS', 'MIN'][i]}</PText></PBox>)}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ flex: 1, border: `1px solid ${v.border}`, background: v.surface, borderRadius: v.radius, padding: '7px 9px', textAlign: 'left', fontSize: 10, color: v.muted }}>email@example.com</div>
          <PButton v={v} primary>Notify Me</PButton>
        </div>
      </div>
    </div>
  );
}

// ─── Resume Page Template ────────────────────────────────────────────────────

export function ResumePageTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif' }}>
      <aside style={{ background: v.surface, borderRight: `1px solid ${v.border}`, padding: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: v.accent + '25', marginBottom: 10 }} />
        <PText v={v} size={14} weight={800}>Alex Carter</PText>
        <PText v={v} size={10} color={v.muted} style={{ marginBottom: 12 }}>Product Designer</PText>
        {['Contact', 'Skills', 'Projects'].map((x, i) => <PSidebarItem key={x} label={x} active={i === 1} v={v} />)}
      </aside>
      <main style={{ padding: 16, overflow: 'hidden' }}>
        <PText v={v} size={20} weight={800} style={{ marginBottom: 4 }}>Experience</PText>
        <PText v={v} size={11} color={v.muted} style={{ marginBottom: 14 }}>A timeline-first personal resume website.</PText>
        {['Senior Designer · 2024', 'Product Designer · 2021', 'UX Intern · 2020'].map((item) => (
          <div key={item} style={{ borderLeft: `2px solid ${v.accent}`, padding: '0 0 12px 12px', marginBottom: 2 }}>
            <PText v={v} size={12} weight={700}>{item}</PText>
            <PLine w="72%" v={v} h={6} />
            <PLine w="55%" v={v} h={6} />
          </div>
        ))}
      </main>
    </div>
  );
}

// ─── Classic Admin Template ─────────────────────────────────────────────────

export function ClassicAdminTemplate({ v }: { v: PreviewStyleVars }) {
  return <DashboardTemplate v={v} />;
}

// ─── Microblog Feed Template ─────────────────────────────────────────────────

export function MicroblogFeedTemplate({ v }: { v: PreviewStyleVars }) {
  const posts = ['Design systems are just promises kept across screens.', 'Shipping a cleaner composer today.', 'The best empty state teaches the first action.'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '96px 1fr 126px', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ borderRight: `1px solid ${v.border}`, background: v.surface, padding: 10 }}>
        <PText v={v} size={12} weight={800} style={{ marginBottom: 10 }}>Social</PText>
        {['Home', 'Explore', 'Alerts', 'Profile'].map((x, i) => <PSidebarItem key={x} label={x} active={i === 0} v={v} />)}
      </aside>
      <main style={{ borderRight: `1px solid ${v.border}`, overflow: 'hidden' }}>
        <div style={{ padding: 10, borderBottom: `1px solid ${v.border}` }}>
          <PText v={v} size={13} weight={800}>Home</PText>
        </div>
        <div style={{ padding: 10, borderBottom: `1px solid ${v.border}`, display: 'flex', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: v.accent + '33' }} />
          <div style={{ flex: 1 }}>
            <PText v={v} size={11} color={v.muted} style={{ marginBottom: 7 }}>What are you building?</PText>
            <PButton v={v} primary>Post</PButton>
          </div>
        </div>
        {posts.map((p) => (
          <div key={p} style={{ padding: 10, borderBottom: `1px solid ${v.border}` }}>
            <PText v={v} size={11} weight={700}>Alex Studio <span style={{ color: v.muted, fontWeight: 400 }}>@alex · 12m</span></PText>
            <PText v={v} size={11} style={{ margin: '5px 0 8px' }}>{p}</PText>
            <div style={{ display: 'flex', gap: 18 }}>
              {['Reply', 'Repost', 'Like'].map((x) => <PText key={x} v={v} size={9} color={v.muted}>{x}</PText>)}
            </div>
          </div>
        ))}
      </main>
      <aside style={{ padding: 10, background: v.surface }}>
        <PBox v={v}>
          <PLabel v={v}>Trending</PLabel>
          {['Design Ops', 'Launch Day', 'Frontend'].map((x) => <PText key={x} v={v} size={10} weight={600} style={{ marginBottom: 7 }}>{x}</PText>)}
        </PBox>
      </aside>
    </div>
  );
}

// ─── Document Workspace Template ─────────────────────────────────────────────

export function DocumentWorkspaceTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '128px 1fr 100px', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={11} weight={800} style={{ marginBottom: 10 }}>Workspace</PText>
        {['Roadmap', 'Design Brief', 'Notes', 'Archive'].map((x, i) => <PSidebarItem key={x} label={x} active={i === 1} v={v} />)}
      </aside>
      <main style={{ padding: '18px 28px', overflow: 'hidden' }}>
        <PText v={v} size={24} weight={800} style={{ marginBottom: 6 }}>Design Brief</PText>
        <PText v={v} size={12} color={v.muted} style={{ marginBottom: 18 }}>A quiet block-editor style document workspace.</PText>
        <PPhoto pack="developer" index={1} v={v} style={{ height: 70, marginBottom: 14 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.16))" />
        <PText v={v} size={15} weight={700} style={{ marginBottom: 8 }}>Goals</PText>
        {[88, 74, 91, 62].map((w) => <PLine key={w} w={`${w}%`} v={v} h={8} />)}
        <PBox v={v} style={{ marginTop: 16 }}>
          <PText v={v} size={11} color={v.muted}>/ Type a command or add a block</PText>
        </PBox>
      </main>
      <aside style={{ background: v.surface, borderLeft: `1px solid ${v.border}`, padding: 10 }}>
        <PLabel v={v}>Comments</PLabel>
        <PLine w="80%" v={v} />
        <PLine w="65%" v={v} />
      </aside>
    </div>
  );
}

// ─── Video Grid Template ─────────────────────────────────────────────────────

export function VideoGridTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '104px 1fr', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        {['Home', 'Shorts', 'Subs', 'Library'].map((x, i) => <PSidebarItem key={x} label={x} active={i === 0} v={v} />)}
      </aside>
      <main>
        <div style={{ padding: 10, borderBottom: `1px solid ${v.border}`, display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, border: `1px solid ${v.border}`, background: v.surface, borderRadius: 999, padding: '6px 10px', fontSize: 10, color: v.muted }}>Search videos</div>
          <PButton v={v} primary>Search</PButton>
        </div>
        <div style={{ padding: 10, display: 'flex', gap: 6 }}>
          {['All', 'Design', 'Music', 'Live'].map((x, i) => <PButton key={x} v={v} primary={i === 0}>{x}</PButton>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: '0 10px 10px' }}>
          {seedData.videos.concat(seedData.videos.slice(0, 2)).map((video, i) => (
            <div key={`${video.title}-${i}`}>
              <PPhoto pack="video" index={i} v={v} style={{ aspectRatio: '16/9', marginBottom: 6, position: 'relative' }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.25))">
                <span style={{ position: 'absolute', right: 4, bottom: 4, background: '#000', color: '#fff', fontSize: 8, padding: '1px 4px', borderRadius: 2 }}>{video.duration}</span>
              </PPhoto>
              <PText v={v} size={9} weight={700}>{video.title}</PText>
              <PText v={v} size={8} color={v.muted}>{video.channel}</PText>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// ─── Music Library Template ──────────────────────────────────────────────────

export function MusicLibraryTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '116px 1fr', gridTemplateRows: '1fr 58px', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <aside style={{ background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={12} weight={800} style={{ marginBottom: 10 }}>Library</PText>
        {['Home', 'Search', 'Playlists', 'Albums'].map((x, i) => <PSidebarItem key={x} label={x} active={i === 2} v={v} />)}
      </aside>
      <main style={{ padding: 14, overflow: 'hidden' }}>
        <PText v={v} size={18} weight={800} style={{ marginBottom: 10 }}>Good evening</PText>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {seedData.songs.map((song, i) => (
            <div key={song.title}>
              <PPhoto pack="music" index={i} v={v} style={{ aspectRatio: '1/1', marginBottom: 6 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.20))" />
              <PText v={v} size={10} weight={700}>{song.title}</PText>
              <PText v={v} size={8} color={v.muted}>{song.artist}</PText>
            </div>
          ))}
        </div>
      </main>
      <div style={{ gridColumn: '1 / span 2', borderTop: `1px solid ${v.border}`, background: v.surface, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 12px' }}>
        <PPhoto pack="music" index={1} v={v} style={{ width: 38, height: 38, flexShrink: 0 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.12))" />
        <div style={{ width: 110 }}><PText v={v} size={11} weight={700}>Night Circuit</PText><PText v={v} size={9} color={v.muted}>Glass Harbor</PText></div>
        <div style={{ flex: 1 }}><PBar width="42%" v={v} /></div>
        <PButton v={v} primary>Play</PButton>
      </div>
    </div>
  );
}

// ─── Product Story Template ──────────────────────────────────────────────────

export function ProductStoryTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <PPhoto pack="product" index={0} v={v} style={{ height: '58%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 0 }} overlay={`linear-gradient(rgba(0,0,0,0.18), ${v.bg}44)`}>
        <div style={{ textAlign: 'center', maxWidth: 310 }}>
          <PText v={v} size={11} weight={800} color={v.accent} style={{ letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>New Product</PText>
          <PText v={v} size={32} weight={900} style={{ marginBottom: 10 }}>Engineered for the long road</PText>
          <PButton v={v} primary>Explore Story</PButton>
        </div>
      </PPhoto>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: 12 }}>
        {['Design', 'Range', 'Proof'].map((x) => <PBox key={x} v={v}><PText v={v} size={12} weight={800}>{x}</PText><PLine w="72%" v={v} h={6} /></PBox>)}
      </div>
    </div>
  );
}

// ─── Drawing Game Room Template ──────────────────────────────────────────────

export function DrawingGameRoomTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '82px 1fr 118px', gridTemplateRows: '36px 1fr', height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <header style={{ gridColumn: '1 / span 3', borderBottom: `1px solid ${v.border}`, background: v.surface, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px' }}>
        <PText v={v} size={12} weight={800}>Round 3 · Draw: animal</PText>
        <PText v={v} size={12} weight={800} color={v.accent}>00:42</PText>
      </header>
      <aside style={{ background: v.surface, borderRight: `1px solid ${v.border}`, padding: 8 }}>
        {['Brush', 'Erase', 'Fill'].map((x, i) => <PButton key={x} v={v} primary={i === 0}>{x}</PButton>)}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, marginTop: 8 }}>
          {['#ef4444', '#22c55e', '#3b82f6', '#f59e0b', '#111827', '#ffffff'].map((c) => <div key={c} style={{ height: 14, background: c, border: `1px solid ${v.border}`, borderRadius: 3 }} />)}
        </div>
      </aside>
      <main style={{ padding: 12 }}>
        <PPhoto pack="drawing" index={0} v={v} style={{ height: '100%', border: `2px solid ${v.border}`, position: 'relative' }} overlay="linear-gradient(rgba(255,255,255,0.62), rgba(255,255,255,0.62))">
          <div style={{ position: 'absolute', left: '24%', top: '30%', width: '44%', height: '36%', border: `4px solid ${v.accent}`, borderRadius: '50%' }} />
        </PPhoto>
      </main>
      <aside style={{ background: v.surface, borderLeft: `1px solid ${v.border}`, padding: 8 }}>
        <PLabel v={v}>Guesses</PLabel>
        {['cat?', 'rabbit', 'fox maybe'].map((x) => <PText key={x} v={v} size={10} style={{ marginBottom: 6 }}>{x}</PText>)}
        <PLabel v={v}>Score</PLabel>
        <PText v={v} size={10}>Mia 420</PText>
        <PText v={v} size={10}>Leo 380</PText>
      </aside>
    </div>
  );
}

// ─── Repository Code Template ────────────────────────────────────────────────

export function RepoCodeTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ height: '100%', background: v.bg, color: v.text, fontFamily: 'system-ui, sans-serif', overflow: 'hidden' }}>
      <div style={{ padding: '10px 14px', borderBottom: `1px solid ${v.border}`, background: v.surface }}>
        <PText v={v} size={13} weight={800}>owner / design-system</PText>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          {['Code', 'Issues', 'Pull requests', 'Actions'].map((x, i) => <PText key={x} v={v} size={10} weight={i === 0 ? 700 : 400} color={i === 0 ? v.accent : v.muted}>{x}</PText>)}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 150px', gap: 12, padding: 12 }}>
        <PBox v={v} style={{ padding: 0, overflow: 'hidden' }}>
          {['src/', 'components/', 'package.json', 'README.md'].map((x, i) => (
            <div key={x} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderBottom: `1px solid ${v.border}`, fontSize: 11 }}>
              <span>{x}</span><span style={{ color: v.muted }}>{i === 3 ? 'docs' : 'update'}</span>
            </div>
          ))}
        </PBox>
        <PBox v={v}>
          <PLabel v={v}>About</PLabel>
          <PPhoto pack="developer" index={0} v={v} style={{ height: 48, marginBottom: 8 }} overlay="linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.18))" />
          <PLine w="90%" v={v} />
          <PLine w="70%" v={v} />
          <PButton v={v} primary>Clone</PButton>
        </PBox>
      </div>
    </div>
  );
}

// ─── Generic Template ─────────────────────────────────────────────────────────

export function GenericTemplate({ v }: { v: PreviewStyleVars }) {
  return (
    <div style={{ display: 'flex', height: '100%', background: v.bg, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: 110, background: v.surface, borderRight: `1px solid ${v.border}`, padding: 10 }}>
        <PText v={v} size={11} weight={700} style={{ marginBottom: 12 }}>App</PText>
        {['Dashboard', 'Content', 'Settings', 'Help'].map((l, i) => (
          <PSidebarItem key={l} label={l} active={i === 0} v={v} />
        ))}
      </div>
      <div style={{ flex: 1, padding: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <PText v={v} size={14} weight={700}>Dashboard</PText>
          <PButton v={v} primary>+ Create New</PButton>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <PMetricCard label="Metric A" value="1,284" delta="+4.2%" positive v={v} />
          <PMetricCard label="Metric B" value="89.4%" delta="+1.1%" positive v={v} />
          <PMetricCard label="Metric C" value="204" delta="-3.0%" positive={false} v={v} />
        </div>
        <PBox v={v} style={{ height: 80, marginBottom: 12 }}>
          <PLabel v={v}>Activity</PLabel>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 50 }}>
            {[55, 40, 65, 50, 70, 60, 80, 55, 75, 85, 70, 90].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 11 ? v.accent : v.accent + '44', borderRadius: '2px 2px 0 0' }} />
            ))}
          </div>
        </PBox>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: `1px solid ${v.border}` }}>
            <PPhoto pack="agency" index={i} v={v} style={{ width: 24, height: 24, flexShrink: 0 }} overlay="linear-gradient(rgba(0,0,0,0.00), rgba(0,0,0,0.08))" />
            <div style={{ flex: 1 }}>
              <PLine w="60%" v={v} h={8} />
              <PLine w="40%" v={v} h={6} />
            </div>
            <PButton v={v}>View</PButton>
          </div>
        ))}
      </div>
    </div>
  );
}
