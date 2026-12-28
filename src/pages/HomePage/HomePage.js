import "./HomePage.scss"

export function HomePage() {
  return /*html*/ `
    <section class="Hero_section" id="home">
        <div class="Container">
          <div class="Sub_container">
            <img class="Abstract_line" src="./assets/icon/Abstract Line.svg" alt="" />
            <div class="Icon_container">
              <img class="Icon" src="./assets/icon/Icon2.svg" alt="" />
            </div>
            <p class="Heading"><span class="First_word">Unlock </span>Your Creative Potential</p>
          </div>
          <div class="Text_container">
            <h1>with Online Design and Development Courses.</h1>
            <p>Learn from Industry Experts and Enhance Your Skills.</p>
          </div>
        </div>
        <div class="Hero_section_buttons_container">
          <div class="Hero_section_buttons">
            <a class="Explore_Courses" href="#courses">Explore Courses</a>
          </div>
          <div class="Hero_section_buttons_2">
            <a class="View_Pricing" href="#pricing">View Pricing</a>
          </div>
        </div>
      </section>

      <section class="Container_card">
        <a class="Card_zapier" href="https://zapier.com" target="_blank" rel="noopener"
          ><img class="Card_zapier_icon" src="./assets/icon/Zapier.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_spotify" href="https://spotify.com" target="_blank" rel="noopener"
          ><img class="Card_spotify_icon" src="./assets/icon/Spotify.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_zoom" href="https://zoom.us" target="_blank" rel="noopener"
          ><img class="Card_zoom_icon" src="./assets/icon/Zoom.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_amazon" href="https://amazon.com" target="_blank" rel="noopener"
          ><img class="Card_amazon_icon" src="./assets/icon/Amazon.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_adobe" href="https://adobe.com" target="_blank" rel="noopener"
          ><img class="Card_adobe_icon" src="./assets/icon/Adobe.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_notion" href="https://notion.so" target="_blank" rel="noopener"
          ><img class="Card_notion_icon" src="./assets/icon/Notion.svg" alt=""
        /></a>
        <div class="Line"><img src="./assets/icon/Line.png" alt="" /></div>

        <a class="Card_netflix" href="https://netflix.com" target="_blank" rel="noopener"
          ><img class="Card_netflix_icon" src="./assets/icon/Netslix.svg" alt=""
        /></a>
      </section>

      <video class="Video" controls poster="">
        <source
          src="./assets/image/mixkit-woman-and-man-working-in-an-office-312-hd-ready.mp4"
          type="video/mp4"
        />
      </video>

      <section class="Benefits" id="about">
        <div class="Benefit_container">
          <h2 class="Benefit_container_heading">Benefits</h2>
          <p class="Benefit_container_paragraph">
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
            et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
            feugiat senectus in.
          </p>
          <div class="Benefit_container_btn">
            <a class="View_all" href="#about">View All</a>
          </div>
        </div>
        <div class="Benefit_card">
          <div class="Benefit_card_container">
            <h3 class="Card_number">01</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">02</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Expert Instruction</h3>
              <p class="Benefit_text_p1">
                Learn from industry experts who have hands-on experience in design and development.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">03</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Diverse Course Offerings</h3>
              <p class="Benefit_text_p1">
                Explore a wide range of design and development courses covering various topics.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">04</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Updated Curriculum</h3>
              <p class="Benefit_text_p1">
                Access courses with up-to-date content reflecting the latest trends and industry
                practices.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">05</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>

          <div class="Benefit_card_container">
            <h3 class="Card_number">06</h3>
            <div class="Benefit_text_container">
              <h3 class="Benefit_text_h1">Flexible Learning Schedule</h3>
              <p class="Benefit_text_p1">
                Fit your coursework around your existing commitments and obligations.
              </p>
            </div>
            <a class="Benefit_btn" href="#"><img src="./assets/icon/Icon3.svg" alt="" /></a>
          </div>
        </div>
      </section>

      <section class="Courses" id="courses">
        <div class="Courses_container">
          <h2 class="Courses_container_heading">Our Courses</h2>
          <p class="Courses_container_paragraph">
            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
            et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
            feugiat senectus in.
          </p>
          <div class="Courses_container_btn">
            <a class="View_all" href="#courses">View All</a>
          </div>
        </div>

        <div class="Courses_list">
          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">4 Weeks</span>
              <span class="Course_tag">Beginner</span>
              <span class="Course_author">By John Smith</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Web Design Fundamentals</h3>
              <p class="Course_desc">
                Learn the fundamentals of web design, including HTML, CSS, and responsive design
                principles. Develop the skills to create visually appealing and user-friendly
                websites.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>
          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image2.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">6 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By Emily Johnson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">UI/UX Design</h3>
              <p class="Course_desc">
                Master the art of creating intuitive user interfaces (UI) and enhancing user
                experiences (UX). Learn design principles, wireframing, prototyping, and usability
                testing techniques.
              </p>
            </div>
            <a class="Course_btn" href="./courseopenpage.html">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/a7d3f078dc042dad81bad99e7f006e230e937e06.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">8 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By David Brown</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Mobile App Development</h3>
              <p class="Course_desc">
                Dive into the world of mobile app development. Learn to build native iOS and Android
                applications using industry-leading frameworks like Swift and Kotlin.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image3.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">10 Weeks</span>
              <span class="Course_tag">Beginner</span>
              <span class="Course_author">By Sarah Thompson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Graphic Design for Beginners</h3>
              <p class="Course_desc">
                Discover the fundamentals of graphic design, including typography, color theory,
                layout design, and image manipulation techniques. Create visually stunning designs
                for print and digital media.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image4.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">10 Weeks</span>
              <span class="Course_tag">Intermediate</span>
              <span class="Course_author">By Michael Adams</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Front-End Web Development</h3>
              <p class="Course_desc">
                Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and
                popular frameworks like Bootstrap and React. Build interactive and responsive
                websites.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>

          <div class="Course_card">
            <div class="Card_image">
              <img src="./assets/image/Image5.png" alt="" />
            </div>
            <div class="Course_container">
              <span class="Course_tag">6 Weeks</span>
              <span class="Course_tag">Advance</span>
              <span class="Course_author">By Jennifer Wilson</span>
            </div>
            <div class="Course_text">
              <h3 class="Course_title">Advanced JavaScript</h3>
              <p class="Course_desc">
                Take your JavaScript skills to the next level. Explore advanced concepts like
                closures, prototypes, asynchronous programming, and ES6 features. Build complex
                applications with confidence.
              </p>
            </div>
            <a class="Course_btn" href="#pricing">Get it Now</a>
          </div>
        </div>
      </section>

      <section class="Testimonials" id="testimonials">
        <div class="Testimonials_container">
          <div class="Testimonials_text_container">
            <h2 class="Our_Testimonials">Our Testimonials</h2>
            <p class="Testimonials_paragraph">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
              et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
              feugiat senectus in.
            </p>
          </div>
          <div class="Testimonials_btn">
            <a class="View_All" href="#testimonials">View All</a>
          </div>
        </div>
        <div class="Testimonials_item">
          <div class="Testimonials_item_1">
            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The web design course provided a solid foundation for me. The instructors were
                  knowledgeable and supportive, and the interactive learning environment was
                  engaging. I highly recommend it!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image6.png" alt="" />
                  </span>
                  <span class="Item_name">Sarah L</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The UI/UX design course exceeded my expectations. The instructor's expertise and
                  practical assignments helped me improve my design skills. I feel more confident in
                  my career now. Thank you!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image7.png" alt="" />
                  </span>
                  <span class="Item_name">Jason M</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  The mobile app development course was fantastic! The step-by-step tutorials and
                  hands-on projects helped me grasp the concepts easily. I'm now building my own
                  app. Great course!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image8.png" alt="" />
                  </span>
                  <span class="Item_name">Emily R</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>

            <div class="Item_card">
              <div class="Item_card_container">
                <p class="Item_paragraph">
                  I enrolled in the graphic design course as a beginner, and it was the perfect
                  starting point. The instructor's guidance and feedback improved my design
                  abilities significantly. I'm grateful for this course!
                </p>
              </div>
              <span class="Line"></span>
              <div class="Item_card_container_2">
                <div class="Iten_sub_container">
                  <span class="Item_image">
                    <img src="./assets/image/Image9.png" alt="" />
                  </span>
                  <span class="Item_name">Michael K</span>
                </div>
                <a class="Item_btn" href="#testimonials">Read Full Story</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="Price" id="pricing">
        <div class="Price_container_1">
          <div class="Price_text_container">
            <h2 class="Price_text_heading">Our Pricing</h2>
            <p class="Price_paragraph">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet
              et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla
              feugiat senectus in.
            </p>
          </div>
        </div>
        <div class="Price_container_2">
          <div class="Price_card_1">
            <div class="Price_card_1_cont">
              <h3 class="Price_card_1_heading">Free Plan</h3>
            </div>
            <div class="Price_card_text_cont">
              <span class="Price_number">$0</span>
              <span class="Price_text">/month</span>
            </div>
            <div class="Price_card_2_cont">
              <div class="Price_card_sub">
                <h3 class="Price_card_sub_text">Available Features</h3>
                <div class="Price_item">
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Access to selected free courses.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Limited course materials and resources.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Basic community support.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">No certification upon completion.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Ad-supported platform.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Access to exclusive Pro Plan community forums.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Early access to new courses and updates.</span>
                  </label>
                </div>
              </div>
              <a class="Price_btn" href="#"> Get Started </a>
            </div>
          </div>
          <div class="Price_card_1">
            <div class="Price_card_1_cont">
              <h3 class="Price_card_1_heading">Pro Plan</h3>
            </div>
            <div class="Price_card_text_cont">
              <span class="Price_number">$79</span>
              <span class="Price_text">/month</span>
            </div>
            <div class="Price_card_2_cont">
              <div class="Price_card_sub">
                <h3 class="Price_card_sub_text">Available Features</h3>
                <div class="Price_item">
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Unlimited access to all courses.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Unlimited course materials and resources.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Priority support from instructors.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Course completion certificates.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" checked />
                    <span class="Check">Ad-free experience.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Access to exclusive Pro Plan community forums.</span>
                  </label>
                  <label class="Price_future">
                    <input class="Price_icon_check" type="checkbox" />
                    <span class="Check">Early access to new courses and updates.</span>
                  </label>
                </div>
              </div>
              <a class="Price_btn" href="#"> Get Started </a>
            </div>
          </div>
          <div class="Price_card_2"></div>
        </div>
      </section>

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
