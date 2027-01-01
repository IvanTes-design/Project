import { getRate } from '@/api/index.js';
import { translatePage } from '@/i18n/index.js';

const STORAGE_KEY = 'skillbridge-currency';

const prices = {
  month: [0, 79],
  year: [0, 790],
};

let period = 'month';
let currency = 'USD';
let rate = 1;

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(price * rate);
}

function showPrices() {
  document.querySelectorAll('.Pricing_number').forEach((element, index) => {
    element.textContent = formatPrice(prices[period][index]);
  });

  document.querySelectorAll('.Pricing_period').forEach((element) => {
    element.textContent = `/${period}`;
  });

  translatePage(document.querySelector('.Pricing'));
}

function changePeriod(activeTab) {
  period = activeTab.dataset.period;

  document.querySelectorAll('.Pricing_tab').forEach((tab) => {
    tab.classList.toggle('Pricing_tab_active', tab === activeTab);
  });

  showPrices();
}

async function changeCurrency(select, status) {
  const newCurrency = select.value;

  select.disabled = true;
  status.textContent = 'Loading exchange rate...';
    translatePage(status);

  try {
    rate = await getRate(newCurrency);
    currency = newCurrency;
    localStorage.setItem(STORAGE_KEY, currency);
    status.textContent = currency === 'USD' ? '' : `1 USD = ${rate.toFixed(2)} ${currency}`;
  } catch (error) {
    console.error(error);
    select.value = currency;
    status.textContent = 'Could not load the exchange rate. Please try again later.';
  } finally {
    select.disabled = false;
    showPrices();
  }
}

export function initPricing() {
  const select = document.querySelector('#currency');

  if (!select) {
    return;
  }

  const status = document.querySelector('.Pricing_status');

  document.querySelectorAll('.Pricing_tab').forEach((tab) => {
    tab.addEventListener('click', () => changePeriod(tab));
  });

  select.addEventListener('change', () => changeCurrency(select, status));

  const savedCurrency = localStorage.getItem(STORAGE_KEY);

  if (savedCurrency && savedCurrency !== 'USD') {
    select.value = savedCurrency;
    changeCurrency(select, status);
  }
}
