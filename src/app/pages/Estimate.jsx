import { useAppStore } from '../store/context';
import useSelectedIdea from '../components/useSelectedIdea';
import { IdeaPicker, PageHead } from '../components/ui';
import { CURRENCIES, calcEstimate, emptyEstimate, formatMoney } from '../data/money';

function LineItems({ title, hint, lines, onChange, currency }) {
  const update = (i, field, value) => onChange(lines.map((l, idx) => (idx === i ? { ...l, [field]: value } : l)));
  return (
    <section className="card">
      <div className="card-title">{title}</div>
      <div className="card-sub" style={{ marginBottom: 14 }}>{hint}</div>
      {lines.map((line, i) => (
        <div key={i} className="line-row">
          <input
            className="field-input"
            aria-label={`${title} item ${i + 1} name`}
            value={line.label}
            placeholder="Item"
            onChange={(e) => update(i, 'label', e.target.value)}
          />
          <input
            className="field-input"
            aria-label={`${line.label || 'Item'} amount in ${currency}`}
            inputMode="decimal"
            value={line.amount}
            placeholder="0"
            onChange={(e) => update(i, 'amount', e.target.value.replace(/[^\d.,]/g, ''))}
          />
          <button type="button" className="icon-only" aria-label={`Remove ${line.label || 'item'}`} onClick={() => onChange(lines.filter((_, idx) => idx !== i))}>
            <i className="ti ti-x" aria-hidden="true"></i>
          </button>
        </div>
      ))}
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => onChange([...lines, { label: '', amount: '' }])}>
        <i className="ti ti-plus" aria-hidden="true"></i> Add item
      </button>
    </section>
  );
}

export default function Estimate() {
  const { ideas, estimates, saveEstimate, profile, updateProfile } = useAppStore();
  const [key, select, idea] = useSelectedIdea(ideas, { allowGeneral: true });
  const currency = profile.currency || 'NGN';

  const est = { ...emptyEstimate, ...(estimates[key] || {}) };
  const set = (changes) => saveEstimate(key, { ...est, ...changes });
  const r = calcEstimate(est);
  const money = (v) => formatMoney(v, currency);

  return (
    <>
      <PageHead
        title="Estimate"
        subtitle="Work out how much you need to start, what you'll make each month, and when you break even."
        actions={
          <>
            <IdeaPicker ideas={ideas} value={key} onChange={select} allowGeneral label="Estimate for" />
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="currency" className="field-label">Currency</label>
              <select id="currency" className="field-input" value={currency} onChange={(e) => updateProfile({ currency: e.target.value })}>
                {Object.entries(CURRENCIES).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
              </select>
            </div>
          </>
        }
      />

      <div className="split">
        <div className="stack">
          <LineItems
            title="One-time startup costs"
            hint="Everything you need to pay for before your first sale."
            lines={est.startup}
            onChange={(startup) => set({ startup })}
            currency={currency}
          />
          <LineItems
            title="Monthly running costs"
            hint="Costs you pay every month, whether you sell or not."
            lines={est.monthly}
            onChange={(monthly) => set({ monthly })}
            currency={currency}
          />
          <section className="card">
            <div className="card-title">Sales</div>
            <div className="card-sub" style={{ marginBottom: 14 }}>
              One "sale" is one order, booking, client or product.
            </div>
            <div className="grid-3">
              {[
                ['price', 'Price per sale'],
                ['unitCost', 'Cost per sale', 'Materials, packaging, delivery…'],
                ['sales', 'Expected sales / month'],
              ].map(([field, label, hint]) => (
                <div key={field} className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor={`est-${field}`} className="field-label">{label}</label>
                  <input
                    id={`est-${field}`}
                    className="field-input"
                    inputMode="decimal"
                    placeholder="0"
                    value={est[field]}
                    onChange={(e) => set({ [field]: e.target.value.replace(/[^\d.,]/g, '') })}
                  />
                  {hint && <div className="field-hint">{hint}</div>}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="card" style={{ position: 'sticky', top: 80 }} aria-live="polite">
          <div className="card-title">{idea ? idea.title : 'Your numbers'}</div>
          <div className="card-sub" style={{ marginBottom: 10 }}>Updates as you type. Saved automatically.</div>

          <div className="result-row big"><span>Money needed to start</span><strong>{money(r.startup + r.monthlyFixed)}</strong></div>
          <div className="card-sub" style={{ marginTop: -4, marginBottom: 6 }}>Startup costs plus one month of running costs as a safety buffer.</div>
          <div className="result-row"><span>Startup costs</span><strong>{money(r.startup)}</strong></div>
          <div className="result-row"><span>Monthly running costs</span><strong>{money(r.monthlyFixed)}</strong></div>
          <div className="result-row"><span>Profit per sale</span><strong className={r.marginPerSale < 0 ? 'negative' : ''}>{money(r.marginPerSale)}</strong></div>
          <div className="result-row"><span>Monthly revenue</span><strong>{money(r.revenue)}</strong></div>
          <div className="result-row big">
            <span>Monthly profit</span>
            <strong className={r.profit > 0 ? 'positive' : r.profit < 0 ? 'negative' : ''}>{money(r.profit)}</strong>
          </div>
          <div className="result-row">
            <span>Break-even</span>
            <strong>{r.breakEvenSales === null ? '–' : `${r.breakEvenSales.toLocaleString()} sales / month`}</strong>
          </div>
          <div className="result-row">
            <span>Startup cost paid back in</span>
            <strong>{r.paybackMonths === null ? '–' : `${r.paybackMonths} month${r.paybackMonths === 1 ? '' : 's'}`}</strong>
          </div>

          {r.price > 0 && r.marginPerSale <= 0 && (
            <div className="form-alert form-alert-error" style={{ marginTop: 12, marginBottom: 0 }}>
              Each sale costs more than you charge. Raise your price or lower your cost per sale.
            </div>
          )}
          {r.breakEvenSales !== null && r.sales > 0 && r.sales < r.breakEvenSales && (
            <div className="form-alert form-alert-error" style={{ marginTop: 12, marginBottom: 0 }}>
              You need {r.breakEvenSales - r.sales} more sales a month to cover your costs.
            </div>
          )}
          <p className="card-sub" style={{ marginTop: 14 }}>
            These are estimates to help you plan, not financial advice.
          </p>
        </aside>
      </div>
    </>
  );
}