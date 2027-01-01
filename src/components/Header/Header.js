import './Header.scss';

export function Header() {
  return /*html*/ `
    <header class="Header">
        <!-- <div class="Top_banner">
          <p class="Top_banner_text">Free Courses 🌟 Sale Ends Soon, Get It Now</p>
          <img class="Top_banner_icon" src="./assets/icon/Icon.svg" alt="" />
        </div> -->
        <div class="Navbar">
          <a class="Navbar_conteiner_logo" href="./index.html">
            <img class="Navbar_conteiner_image" src="./assets/icon/shape-17.svg" alt="" />
          </a>
          <div class="Buttons_conteiner">
            <a class="Buttons_conteiner_button" href="./index.html">Home</a>
            <a class="Buttons_conteiner_button" href="./courses.html">Courses</a>
            <a class="Buttons_conteiner_button" href="./about.html">About Us</a>
            <a class="Buttons_conteiner_button" href="./pricing.html">Pricing</a>
            <a class="Buttons_conteiner_button" href="./contact.html">Contact</a>
          </div>
          <div class="Buttons_conteiner_2">
            <select class="Language_select" aria-label="Language">
              <option value="en">EN</option>
              <option value="uk">UA</option>
              <option value="cs">CZ</option>
            </select>
            <button class="Theme_btn" type="button" aria-label="Dark theme" aria-pressed="false">☾</button>
            <button class="Buttons_conteiner_text" popovertarget="signup">Sign Up</button>
            <button class="Buttons_conteiner_login" popovertarget="login">
              <span class="Button_login">Login</span>
            </button>
          </div>
          <button class="Burger" popovertarget="mobile-menu" aria-label="Menu">☰</button>
        </div>
      </header>
      <nav class="Mobile_menu" id="mobile-menu" popover>
        <button
          class="Mobile_menu_close"
          popovertarget="mobile-menu"
          popovertargetaction="hide"
          aria-label="Close"
        >
          ✕
        </button>
        <a class="Mobile_menu_link" href="./index.html">Home</a>
        <a class="Mobile_menu_link" href="./courses.html">Courses</a>
        <a class="Mobile_menu_link" href="./about.html">About Us</a>
        <a class="Mobile_menu_link" href="./pricing.html">Pricing</a>
        <a class="Mobile_menu_link" href="./contact.html">Contact</a>
        <button class="Mobile_menu_signup" popovertarget="signup">Sign Up</button>
      </nav>
  `;
}
