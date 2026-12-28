import "./CoursesPage.scss"

export function CoursesPage() {
  return /*html*/ `
    <div class="Course_page_container">
        <h1 class="Left">Online Courses on Design and Development</h1>
        <p class="Right">
          Welcome to our online course page, where you can enhance your skills in design and
          development. Choose from our carefully curated selection of 10 courses designed to provide
          you with comprehensive knowledge and practical experience. Explore the courses below and
          find the perfect fit for your learning journey.
        </p>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Web Design Fundamentals</h2>
                <p class="Courses_paragraph">
                  Learn the fundamentals of web design, including HTML, CSS, and responsive design
                  principles. Develop the skills to create visually appealing and user-friendly
                  websites.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image1.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image10.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">4 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Beginner</span>
                </div>
              </div>
              <span class="Course_name">By John Smith</span>
            </div>
          </div>

          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to HTML</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Styling with CSS</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Introduction to Responsive Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Design Principles for Web</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Building a Basic Website</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">UI/UX Design</h2>
                <p class="Courses_paragraph">
                  Master the art of creating intuitive user interfaces (UI) and enhancing user
                  experiences (UX). Learn design principles, wireframing, prototyping, and usability
                  testing techniques.
                </p>
              </div>
              <a class="Courses_btn" href="./courseopenpage.html">
                <span class="Courses_btn_text">View Course</span>
              </a>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image2.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image11.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image12.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">6 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By Emily Johnson</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to UI/UX Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">User Research and Personas</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Wireframing and Prototyping</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Visual Design and Branding</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Usability Testing and Iteration</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Mobile App Development</h2>
                <p class="Courses_paragraph">
                  Dive into the world of mobile app development. Learn to build native iOS and
                  Android applications using industry-leading frameworks like Swift and Kotlin.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image13.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image14.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image15.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">8 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By David Brown</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to Mobile App Development</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Fundamentals of Swift Programming (iOS)</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Fundamentals of Kotlin Programming (Android)</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Building User Interfaces</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">App Deployment and Testing</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Graphic Design for Beginners</h2>
                <p class="Courses_paragraph">
                  Discover the fundamentals of graphic design, including typography, color theory,
                  layout design, and image manipulation techniques. Create visually stunning designs
                  for print and digital media.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image16.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image17.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image18.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">10 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Beginner</span>
                </div>
              </div>
              <span class="Course_name">By Sarah Thompson</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">Introduction to Graphic Design</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">Typography and Color Theory</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">Layout Design and Composition</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Image Editing and Manipulation</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Designing for Print and Digital Media</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Course_page_container_card">
        <div class="Courses-page_sub_container">
          <div class="Courses_sub_container">
            <div class="Courses_sub">
              <div class="Courses_sub_text">
                <h2 class="Courses_text">Front-End Web Development</h2>
                <p class="Courses_paragraph">
                  Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and
                  popular frameworks like Bootstrap and React. Build interactive and responsive
                  websites.
                </p>
              </div>
              <button class="Courses_btn">
                <p class="Courses_btn_text">View Course</p>
              </button>
            </div>
            <div class="Course_image_container">
              <div class="Course_image">
                <img class="Course_image1" src="./assets/image/Image19.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image20.png" alt="" />
                <img class="Course_image1" src="./assets/image/Image21.png" alt="" />
              </div>
            </div>
            <div class="Course_info_container">
              <div class="Course_down">
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">10 Weeks</span>
                </div>
                <div class="Course_sub_down">
                  <span class="Course_sub_down_text">Intermediate</span>
                </div>
              </div>
              <span class="Course_name">By Michael Adams</span>
            </div>
          </div>
          <div class="Courses_page_sub_container_curr">
            <div class="Courses_sub_container_curr">
              <h3 class="Courses_curr">Curriculum</h3>
            </div>
            <div class="Courses_curr_card">
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">01</h2>
                <p class="Courses_curr_item_text">HTML Fundamentals</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">02</h2>
                <p class="Courses_curr_item_text">CSS Styling and Layouts</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">03</h2>
                <p class="Courses_curr_item_text">JavaScript Basics</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">04</h2>
                <p class="Courses_curr_item_text">Building Responsive Websites</p>
              </div>
              <img class="Courses_curr_line" src="./assets/icon/Line.png" alt="" />
              <div class="Courses_curr_item">
                <h2 class="Courses_curr_item_number">05</h2>
                <p class="Courses_curr_item_text">Introduction to Bootstrap and React</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    `;
}
