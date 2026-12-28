import "./CoursePage.scss"

export function CoursePage() {
  return /*html*/ `
    <div class="Course_page_container">
        <h1 class="Left">UI/UX Design Course</h1>
        <p class="Right">
          Welcome to our UI/UX Design course! This comprehensive program will equip you with the
          knowledge and skills to create exceptional user interfaces (UI) and enhance user
          experiences (UX). Dive into the world of design thinking, wireframing, prototyping, and
          usability testing. Below is an overview of the curriculum
        </p>
      </div>
      <video class="Video" controls poster="">
        <source
          src="./assets/image/mixkit-woman-and-man-working-in-an-office-312-hd-ready.mp4"
          type="video/mp4"
        />
      </video>

      <section class="Open_lessons">
        <div class="Open_card">
          <span class="Open_card_number">01</span>
          <h2 class="Open_card_title">Introduction to UI/UX Design</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Understanding UI/UX Design Principles</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Importance of User-Centered Design</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">The Role of UI/UX Design in Product Development</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">02</span>
          <h2 class="Open_card_title">User Research and Analysis</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Conducting User Research and Interviews</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Analyzing User Needs and Behavior</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating User Personas and Scenarios</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">03</span>
          <h2 class="Open_card_title">Wireframing and Prototyping</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Introduction to Wireframing Tools and Techniques</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating Low-Fidelity Wireframes</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Prototyping and Interactive Mockups</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">04</span>
          <h2 class="Open_card_title">Visual Design and Branding</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Color Theory and Typography in UI Design</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Visual Hierarchy and Layout Design</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Creating a Strong Brand Identity</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>

        <div class="Open_card">
          <span class="Open_card_number">05</span>
          <h2 class="Open_card_title">Usability Testing and Iteration</h2>
          <div class="Open_lesson_list">
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Usability Testing Methods and Techniques</h3>
                <span class="Open_lesson_number">Lesson 01</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                1 Hour
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Analyzing Usability Test Results</h3>
                <span class="Open_lesson_number">Lesson 02</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
            <div class="Open_lesson">
              <div class="Open_lesson_text">
                <h3 class="Open_lesson_title">Iterating and Improving UX Designs</h3>
                <span class="Open_lesson_number">Lesson 03</span>
              </div>
              <span class="Open_lesson_time">
                <img src="./assets/icon/Icon11.svg" alt="" />
                45 Minutes
              </span>
            </div>
          </div>
        </div>
      </section>
    `;
}
