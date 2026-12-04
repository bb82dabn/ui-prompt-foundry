import React from 'react';

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-1.5 font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundry-accent focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizes = {
    sm: 'h-7 px-2.5 text-xs',
    md: 'h-8 px-3 text-sm',
  };

  const variants = {
    primary:
      'bg-foundry-accent text-white hover:bg-foundry-accentHover border border-transparent',
    secondary:
      'bg-white text-foundry-text border border-foundry-border hover:border-foundry-borderStrong hover:bg-foundry-panel',
    ghost: 'bg-transparent text-foundry-textSecondary border border-transparent hover:bg-foundry-panel hover:text-foundry-text',
    danger:
      'bg-white text-foundry-error border border-foundry-border hover:bg-foundry-errorSubtle hover:border-foundry-error',
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-foundry-panel text-foundry-textSecondary border border-foundry-border',
    accent: 'bg-foundry-accentSubtle text-foundry-accent border border-foundry-accentMuted',
    success: 'bg-foundry-successSubtle text-foundry-success border border-green-200',
    warning: 'bg-foundry-warningSubtle text-foundry-warning border border-amber-200',
    error: 'bg-foundry-errorSubtle text-foundry-error border border-red-200',
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

// ─── Toggle ───────────────────────────────────────────────────────────────────

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  compact?: boolean;
}

export function Toggle({ checked, onChange, label, description, compact }: ToggleProps) {
  return (
    <label className={`flex items-start gap-2.5 cursor-pointer group ${compact ? 'py-0.5' : 'py-1'}`}>
      <div className="relative flex-shrink-0 mt-0.5">
        <button
          role="switch"
          type="button"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={`w-8 h-4.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundry-accent focus-visible:ring-offset-1 border ${
            checked
              ? 'bg-foundry-accent border-foundry-accent'
              : 'bg-foundry-panel border-foundry-borderStrong'
          }`}
          style={{ height: '18px', width: '32px' }}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform shadow-foundry-sm ${
              checked ? 'translate-x-3.5' : 'translate-x-0'
            }`}
            style={{ width: '14px', height: '14px' }}
          />
        </button>
      </div>
      <div className="min-w-0">
        <div className={`text-sm font-medium text-foundry-text leading-none ${compact ? 'text-xs' : ''}`}>
          {label}
        </div>
        {description && !compact && (
          <div className="text-xs text-foundry-muted mt-0.5 leading-relaxed">{description}</div>
        )}
      </div>
    </label>
  );
}

// ─── Checkbox ────────────────────────────────────────────────────────────────

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export function Checkbox({ checked, onChange, label, description }: CheckboxProps) {
  return (
    <label className="flex items-start gap-2 cursor-pointer group py-0.5">
      <div className="flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-3.5 h-3.5 rounded border-foundry-borderStrong text-foundry-accent focus:ring-foundry-accent focus:ring-offset-0 cursor-pointer"
        />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium text-foundry-text leading-none">{label}</div>
        {description && (
          <div className="text-2xs text-foundry-muted mt-0.5">{description}</div>
        )}
      </div>
    </label>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────

interface SelectOption {
  id: string;
  label: string;
  group?: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  hint?: string;
  placeholder?: string;
  className?: string;
}

export function Select({ value, onChange, options, label, hint, placeholder, className = '' }: SelectProps) {
  // Group options
  const grouped = options.reduce<Record<string, SelectOption[]>>((acc, opt) => {
    const group = opt.group ?? '__ungrouped';
    if (!acc[group]) acc[group] = [];
    acc[group].push(opt);
    return acc;
  }, {});

  const hasGroups = Object.keys(grouped).some((k) => k !== '__ungrouped');

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <div className="flex items-center gap-1">
          <label className="text-xs font-semibold text-foundry-textSecondary uppercase tracking-wide">
            {label}
          </label>
        </div>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-8 px-2.5 text-sm bg-white border border-foundry-border rounded-md text-foundry-text focus:outline-none focus:ring-2 focus:ring-foundry-accent focus:border-foundry-accent transition-colors appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238a8a80' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 8px center',
          paddingRight: '28px',
        }}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {hasGroups
          ? Object.entries(grouped).map(([group, opts]) =>
              group === '__ungrouped' ? (
                opts.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))
              ) : (
                <optgroup key={group} label={group}>
                  {opts.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ),
            )
          : options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
      </select>
      {hint && <p className="text-2xs text-foundry-muted leading-relaxed">{hint}</p>}
    </div>
  );
}

// ─── Textarea ─────────────────────────────────────────────────────────────────

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export function Textarea({ label, hint, className = '', ...rest }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-foundry-textSecondary uppercase tracking-wide">
          {label}
        </label>
      )}
      <textarea
        className="w-full px-2.5 py-2 text-sm bg-white border border-foundry-border rounded-md text-foundry-text placeholder-foundry-muted focus:outline-none focus:ring-2 focus:ring-foundry-accent focus:border-foundry-accent transition-colors resize-none font-sans"
        {...rest}
      />
      {hint && <p className="text-2xs text-foundry-muted leading-relaxed">{hint}</p>}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string;
  description?: string;
  collapsed: boolean;
  onToggle: () => void;
  badge?: string;
}

export function SectionHeader({ title, description, collapsed, onToggle, badge }: SectionHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-2 py-2 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundry-accent rounded"
    >
      <div className="flex items-center gap-2 min-w-0">
        <h3 className="text-sm font-semibold text-foundry-text truncate">{title}</h3>
        {badge && <Badge variant="accent">{badge}</Badge>}
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {description && !collapsed && (
          <span className="text-2xs text-foundry-muted hidden sm:block">{description}</span>
        )}
        <svg
          className={`w-4 h-4 text-foundry-muted transition-transform ${collapsed ? '' : 'rotate-180'}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </button>
  );
}

// ─── ConfigGroup ─────────────────────────────────────────────────────────────

interface ConfigGroupProps {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  children: React.ReactNode;
  defaultCollapsed?: boolean;
}

export function ConfigGroup({ id, title, description, badge, children, defaultCollapsed = false }: ConfigGroupProps) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);

  return (
    <div className="border-b border-foundry-border last:border-b-0">
      <div className="px-4">
        <SectionHeader
          title={title}
          description={description}
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
          badge={badge}
        />
      </div>
      {!collapsed && (
        <div className="px-4 pb-4 flex flex-col gap-3">{children}</div>
      )}
    </div>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────

export function Divider({ className = '' }: { className?: string }) {
  return <div className={`border-t border-foundry-border ${className}`} />;
}

// ─── Tab Bar ─────────────────────────────────────────────────────────────────

interface TabBarProps {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}

export function TabBar({ tabs, active, onChange }: TabBarProps) {
  return (
    <div className="flex border-b border-foundry-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundry-accent ${
            active === tab.id
              ? 'text-foundry-accent border-b-2 border-foundry-accent -mb-px'
              : 'text-foundry-muted hover:text-foundry-text'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ─── Copy Button ─────────────────────────────────────────────────────────────

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({ text, label = 'Copy', className = '' }: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      onClick={handleCopy}
      variant={copied ? 'primary' : 'secondary'}
      size="sm"
      className={className}
    >
      {copied ? (
        <>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </svg>
          {label}
        </>
      )}
    </Button>
  );
}
