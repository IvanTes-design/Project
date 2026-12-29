export function Faq() {
  return /*html*/ `
      <section class="FAQ" id="faq">
        <div class="FAQ_container">
          <div class="FAQ_text_container">
            <h2 class="FAQ_text_heading">Frequently Asked Questions</h2>
            <h3 class="FAQ_text_text">
              Still you have any questions? Contact our Team via support@skillbridge.com
            </h3>
            <a class="FAQ_btn" href="#faq">See All FAQ’s</a>
          </div>
        </div>

        <div class="FAQ_item_container">
          <div class="FAQ_item_card_1">
            <div class="FAQ_item_card_cont">
              <h3 class="FAQ_item_card_cont_head">Can I enroll in multiple courses at once?</h3>
            </div>
            <p class="FAQ_item_card_cont_paragraph">
              Absolutely! You can enroll in multiple courses simultaneously and access them at your
              convenience.
            </p>
            <div class="FAQ_item_card_sub">
              <h3 class="FAQ_item_card_sub_head">Enrollment Process for Different Courses</h3>

              <a class="FAQ_item_card_sub_btn" href="#">
                <img src="./assets/icon/Icon4.svg" alt="" />
              </a>
            </div>
          </div>
          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">What kind of support can I expect from instructors?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">
              Are the courses self-paced or do they have specific start and end dates?
            </h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">Are there any prerequisites for the courses?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>

          <div class="FAQ_item_card_2">
            <h3 class="FAQ_card_head">Can I download the course materials for offline access?</h3>
            <a class="FAQ_card_btn" href="#">
              <img src="./assets/icon/Icon5.svg" alt="" />
            </a>
          </div>
        </div>
      </section>
  `;
}
