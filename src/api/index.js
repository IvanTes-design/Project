const API_URL = 'https://api.frankfurter.dev/v2/rate';

export async function getRate(currency) {
  if (currency === 'USD') {
    return 1;
  }

  const response = await fetch(`${API_URL}/USD/${currency}`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.rate;
}
