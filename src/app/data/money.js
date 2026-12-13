// Shared money helpers for Estimate and Business Plan.

export const CURRENCIES = { NGN: 'Naira (₦)', USD: 'US dollar ($)', GBP: 'Pound (£)', EUR: 'Euro (€)' };

const num = (v) => {
  const n = parseFloat(String(v ?? '').replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
};

export function formatMoney(value, currency = 'NGN') {
  try {
    return new Intl.NumberFormat(currency === 'NGN' ? 'en-NG' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${currency} ${Math.round(value).toLocaleString()}`;
  }
}

export const emptyEstimate = {
  startup: [
    { label: 'Equipment & tools', amount: '' },
    { label: 'First stock / materials', amount: '' },
    { label: 'Business registration', amount: '' },
    { label: 'Branding & website', amount: '' },
  ],
  monthly: [
    { label: 'Rent / workspace', amount: '' },
    { label: 'Transport & delivery', amount: '' },
    { label: 'Internet & phone', amount: '' },
    { label: 'Marketing', amount: '' },
  ],
  price: '',
  unitCost: '',
  sales: '',
};

export function calcEstimate(e) {
  const startup = e.startup.reduce((s, l) => s + num(l.amount), 0);
  const monthlyFixed = e.monthly.reduce((s, l) => s + num(l.amount), 0);
  const price = num(e.price);
  const unitCost = num(e.unitCost);
  const sales = num(e.sales);
  const marginPerSale = price - unitCost;
  const revenue = price * sales;
  const profit = marginPerSale * sales - monthlyFixed;
  const breakEvenSales = marginPerSale > 0 ? Math.ceil(monthlyFixed / marginPerSale) : null;
  const paybackMonths = profit > 0 && startup > 0 ? Math.ceil(startup / profit) : null;
  return { startup, monthlyFixed, marginPerSale, revenue, profit, breakEvenSales, paybackMonths, price, sales };
}