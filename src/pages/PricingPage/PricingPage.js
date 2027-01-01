import './PricingPage.scss';
import { Faq } from '@/components/index.js';

export function PricingPage() {
  return /*html*/ `
    <div class="Course_page_container">
      <h1 class="Left">Our Pricings</h1>
      <p class="Right">
        Welcome to SkillBridge's Pricing Plan page, where we offer two comprehensive options to cater
        to your needs: Free and Pro. We believe in providing flexible and affordable pricing options
        for our services. Whether you're an individual looking to enhance your skills or a business
        seeking professional development solutions, we have a plan that suits you. Explore our
        pricing options below and choose the one that best fits your requirements.
      </p>
    </div>

    <section class="Pricing">
            <div class="Pricing_tabs">
        <button class="Pricing_tab Pricing_tab_active" type="button" data-period="month">Monthly</button>
        <button class="Pricing_tab" type="button" data-period="year">Yearly</button>
      </div>

      <div class="Pricing_currency">
        <label class="Pricing_currency_label" for="currency">Currency</label>
        <select class="Pricing_select" id="currency">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="CZK">CZK</option>
          <option value="UAH">UAH</option>
        </select>
        <p class="Pricing_status" role="status"></p>
      </div>

      <div class="Pricing_cards">
        <article class="Pricing_card">
          <h2 class="Pricing_name">Free Plan</h2>
          <p class="Pricing_price">
            <span class="Pricing_number">$0</span>
            <span class="Pricing_period">/month</span>
          </p>
          <div class="Pricing_features">
            <h3 class="Pricing_features_title">Available Features</h3>
            <ul class="Pricing_list">
              <li class="Pricing_feature">Access to selected free courses.</li>
              <li class="Pricing_feature">Limited course materials and resources.</li>
              <li class="Pricing_feature">Basic community support.</li>
              <li class="Pricing_feature">No certification upon completion.</li>
              <li class="Pricing_feature">Ad-supported platform.</li>
              <li class="Pricing_feature Pricing_feature_off">Access to exclusive Pro Plan community forums.</li>
              <li class="Pricing_feature Pricing_feature_off">Early access to new courses and updates.</li>
            </ul>
          </div>
          <button class="Pricing_btn" type="button" popovertarget="signup">Get Started</button>
        </article>

        <article class="Pricing_card">
          <h2 class="Pricing_name">Pro Plan</h2>
          <p class="Pricing_price">
            <span class="Pricing_number">$79</span>
            <span class="Pricing_period">/month</span>
          </p>
          <div class="Pricing_features">
            <h3 class="Pricing_features_title">Available Features</h3>
            <ul class="Pricing_list">
              <li class="Pricing_feature">Unlimited access to all courses.</li>
              <li class="Pricing_feature">Unlimited course materials and resources.</li>
              <li class="Pricing_feature">Priority support from instructors.</li>
              <li class="Pricing_feature">Course completion certificates.</li>
              <li class="Pricing_feature">Ad-free experience.</li>
              <li class="Pricing_feature">Access to exclusive Pro Plan community forums.</li>
              <li class="Pricing_feature">Early access to new courses and updates.</li>
            </ul>
          </div>
          <button class="Pricing_btn" type="button" popovertarget="signup">Get Started</button>
        </article>
      </div>
    </section>

    ${Faq()}
  `;
}
