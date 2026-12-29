import "./Footer.scss"

export function Footer() {
  return /*html*/ `
     <footer class="Footer" id="contact">
        <div class="Footer_container">
          <div class="Footer_sub_container">
            <div class="Footer_sub_container_logo">
              <a class="Footer_logo1" href="./index.html">
                <img src="./assets/icon/shape-17.svg" alt="" />
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="mailto:vala_ond@itstep.org">
                <img class="Footer_contact_icon" src="./assets/icon/Icon6.svg" alt="" />
                <span class="Footer_contact_text">vala_ond@itstep.org</span>
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="tel:+420111222333">
                <img class="Footer_contact_icon" src="./assets/icon/Icon7.svg" alt="" />
                <span class="Footer_contact_text">+420111222333</span>
              </a>
            </div>
            <div class="Footer_sub_container_btn">
              <a class="Footer_contact" href="#">
                <img class="Footer_contact_icon" src="./assets/icon/Icon8.svg" alt="" />
                <span class="Footer_contact_text"
                  >Opletalova 1418/23, 110 00<br />Praha 1-Nové Město</span
                >
              </a>
            </div>
          </div>
          <div class="Footer_map">
            <iframe
              class="Footer_map_frame"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2560.164048584855!2d14.42935181245951!3d50.08321537140541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470b94937363f49b%3A0x66749cf4dcb3e64c!2zT3BsZXRhbG92YSAxNDE4LzIzLCAxMTAgMDAgTm92w6kgTcSbc3RvLCDQp9C10YXRltGP!5e0!3m2!1suk!2sus!4v1795792102029!5m2!1suk!2sus"
              width="500"
              height="350"
              style="border: 0"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
            >
            </iframe>
          </div>
          <div class="Footer_sub_container_info">
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">Home</h2>
              <div class="Footer_container_home_btn">
                <a class="Footer_container_home_btn_text" href="./index.html#about">Benefits</a>
                <a class="Footer_container_home_btn_text" href="./courses.html">Our Courses</a>
                <a class="Footer_container_home_btn_text" href="./index.html#testimonials"
                  >Our Testimonials</a
                >
                <a class="Footer_container_home_btn_text" href="./index.html#faq">Our FAQ</a>
              </div>
            </div>
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">About Us</h2>
              <div class="Footer_container_home_btn">
                <a class="Footer_container_home_btn_text" href="./about.html">Company</a>
                <a class="Footer_container_home_btn_text" href="./about.html#achievements">Achievements</a>
                <a class="Footer_container_home_btn_text" href="./about.html#goals">Our Goals</a>
              </div>
            </div>
            <div class="Footer_container_home">
              <h2 class="Footer_container_home1">Social Profiles</h2>
              <div class="Footer_container_home_btn_icon">
                <a
                  class="Footer_container_home_btn_image"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/Icon9.svg" alt="" />
                </a>
                <a
                  class="Footer_container_home_btn_image"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/instagram.png" alt="" />
                </a>
                <a
                  class="Footer_container_home_btn_image"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener"
                >
                  <img src="./assets/icon/Icon10.svg" alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="Footer_line">
          <img src="./assets/icon/LineFooter.png" alt="" />
        </div>
        <h3>© 2023 Skillbridge. All rights reserved.</h3>
      </footer>
    `;
}
