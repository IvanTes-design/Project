import '@/styles/global.scss';
import { Footer, Header, Main, Popups } from '@/components/index.js';
import { renderPage } from '@/app/index.js';
import { CoursePage, CoursesPage, HomePage } from '@/pages/index.js';

// яка назва відповідає якій сторінці
const pages = {
  home: HomePage,
  courses: CoursesPage,
  course: CoursePage,
};

const appElement = document.querySelector('#app');

// 1. збираємо каркас
appElement.innerHTML = `
  ${Header()}
  ${Main()}
  ${Footer()}
  ${Popups()}
`;

// 2. читаємо data-page з HTML і показуємо потрібну сторінку
const page = pages[appElement.dataset.page];
renderPage(page());

import '@/styles/global.scss';
import { Footer, Header, Main, Popups } from '@/components/index.js';
import { renderPage } from '@/app/index.js';
import { CoursePage, CoursesPage, HomePage } from '@/pages/index.js';
import '@/styles/components/_media.scss';
