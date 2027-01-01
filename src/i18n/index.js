import i18next from 'i18next';
import uk from './locales/uk.json';
import cs from './locales/cs.json';

const languageKey = 'skillbridge-language';
const languages = ['en', 'uk', 'cs'];
const attributes = ['placeholder', 'aria-label'];

const originalTexts = new WeakMap();
const originalAttributes = new WeakMap();
const originalTitle = document.title;

function translateText(node) {
  if (!originalTexts.has(node)) {
    originalTexts.set(node, node.nodeValue);
  }

  const original = originalTexts.get(node);
  const key = original.replace(/\s+/g, ' ').trim();

  if (key) {
    node.nodeValue = original.replace(original.trim(), () => i18next.t(key));
  }
}

function translateAttributes(element) {
  if (!originalAttributes.has(element)) {
    const saved = {};
    attributes.forEach((name) => {
      saved[name] = element.getAttribute(name);
    });
    originalAttributes.set(element, saved);
  }

  const saved = originalAttributes.get(element);

  attributes.forEach((name) => {
    if (saved[name]) {
      element.setAttribute(name, i18next.t(saved[name]));
    }
  });
}

export function translatePage(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    translateText(walker.currentNode);
  }

  root.querySelectorAll('[placeholder], [aria-label]').forEach(translateAttributes);
}

function applyLanguage(language) {
  document.documentElement.lang = language;
  document.title = i18next.t(originalTitle);
  translatePage();
}

export function initLanguage() {
  const select = document.querySelector('.Language_select');
  const savedLanguage = localStorage.getItem(languageKey);
  const language = languages.includes(savedLanguage) ? savedLanguage : 'en';

  i18next.init({
    lng: language,
    fallbackLng: 'en',
    keySeparator: false,
    nsSeparator: false,
    initAsync: false,
    resources: {
      en: { translation: {} },
      uk: { translation: uk },
      cs: { translation: cs },
    },
  });

  select.value = language;
  applyLanguage(language);

  select.addEventListener('change', async () => {
    await i18next.changeLanguage(select.value);
    localStorage.setItem(languageKey, select.value);
    applyLanguage(select.value);
  });
}
