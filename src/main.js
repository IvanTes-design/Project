import '@/styles/global.scss';
import { Footer, Header, Main, Popups } from '@/components/index.js';
import { renderPage } from '@/app/index.js';
import {
  AboutPage,
  ContactPage,
  CoursePage,
  CoursesPage,
  HomePage,
  PricingPage,
  initPricing,
} from '@/pages/index.js';
import { initTheme } from '@/theme/index.js';
import { initLanguage } from '@/i18n/index.js';
import { initValidation } from '@/validation/index.js';
import '@/styles/components/_media.scss';

const pages = {
  home: HomePage,
  courses: CoursesPage,
  course: CoursePage,
  about: AboutPage,
  pricing: PricingPage,
  contact: ContactPage,
};

const appElement = document.querySelector('#app');

appElement.innerHTML = `
  ${Header()}
  ${Main()}
  ${Footer()}
  ${Popups()}
`;

const page = pages[appElement.dataset.page];
renderPage(page());
initLanguage();
initTheme();
initValidation();
initPricing();
