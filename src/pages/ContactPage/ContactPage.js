import './ContactPage.scss';

export function ContactPage() {
  return /*html*/ `
    <div class="Course_page_container">
      <h1 class="Left">Contact Us</h1>
      <p class="Right">
        Have a question about our courses, pricing or your account? Fill in the form below and our
        team will get back to you. You can also reach us by email, by phone or on social media.
      </p>
    </div>

    <section class="Contact">
      <form class="Contact_form" id="contact-form" action="#">
        <label class="Contact_label">
          First Name
          <input
            class="Contact_input"
            type="text"
            name="firstName"
            placeholder="Enter First Name"
            autocomplete="given-name"
            required
          />
        </label>
        <label class="Contact_label">
          Last Name
          <input
            class="Contact_input"
            type="text"
            name="lastName"
            placeholder="Enter Last Name"
            autocomplete="family-name"
            required
          />
        </label>
        <label class="Contact_label">
          Email
          <input
            class="Contact_input"
            type="email"
            name="email"
            placeholder="Enter your Email"
            autocomplete="email"
            required
          />
        </label>
        <label class="Contact_label">
          Phone
          <input
            class="Contact_input"
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            autocomplete="tel"
          />
        </label>
        <label class="Contact_label Contact_label_wide">
          Subject
          <input
            class="Contact_input"
            type="text"
            name="subject"
            placeholder="Enter your Subject"
            required
          />
        </label>
        <label class="Contact_label Contact_label_wide">
          Message
          <textarea
            class="Contact_input Contact_textarea"
            name="message"
            placeholder="Enter your Message here..."
            required
          ></textarea>
        </label>
        <button class="Contact_btn" type="submit">Send Your Message</button>
      </form>

      <div class="Contact_info">
        <a class="Contact_card" href="mailto:vala_ond@itstep.org">
          <span class="Contact_icon">
          <img src="./assets/icon/Icon6.svg" alt="">
          </span>
          vala_ond@itstep.org
        </a>
        <a class="Contact_card" href="tel:+420111222333">
          <span class="Contact_icon">
          <img src="./assets/icon/Icon7.svg" alt="">
          </span>
          +420111222333
        </a>
        <div class="Contact_card">
          <span class="Contact_icon">
            <img src="./assets/icon/Icon8.svg" alt="">
          </span>
          Opletalova 1418/23, 110 00 Praha 1-Nové Město
        </div>
        <div class="Contact_card">
          <div class="Contact_social">
            <a class="Contact_icon" href="https://facebook.com" target="_blank" rel="noopener">
              <img src="./assets/icon/Icon9.svg" alt="">
            </a>
            <a class="Contact_icon" href="https://instagram.com" target="_blank" rel="noopener">
              <img src="./assets/icon/instagram.png" alt="">
            </a>
            <a class="Contact_icon" href="https://linkedin.com" target="_blank" rel="noopener">
             <img src="./assets/icon/Icon10.svg" alt="">
            </a>
          </div>
          Social Profiles
        </div>
      </div>
    </section>
  `;
}
