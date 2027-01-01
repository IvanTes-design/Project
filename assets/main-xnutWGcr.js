(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function e(){return`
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
  `}async function t(e){if(e===`USD`)return 1;let t=await fetch(`https://api.frankfurter.dev/v2/rate/USD/${e}`);if(!t.ok)throw Error(`Request failed: ${t.status}`);return(await t.json()).rate}var n=`skillbridge-currency`,r={month:[0,79],year:[0,790]},i=`month`,a=`USD`,o=1;function s(){document.querySelectorAll(`.Pricing_number`).forEach((e,t)=>{e.textContent=function(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:a,currencyDisplay:`narrowSymbol`,maximumFractionDigits:0}).format(e*o)}(r[i][t])}),document.querySelectorAll(`.Pricing_period`).forEach(e=>{e.textContent=`/${i}`})}async function c(e,r){let i=e.value;e.disabled=!0,r.textContent=`Loading exchange rate...`;try{o=await t(i),a=i,localStorage.setItem(n,a),r.textContent=a===`USD`?``:`1 USD = ${o.toFixed(2)} ${a}`}catch(t){console.error(t),e.value=a,r.textContent=`Could not load the exchange rate. Please try again later.`}finally{e.disabled=!1,s()}}var l=`skillbridge-theme`;function u(e){let t=document.querySelector(`.Theme_btn`),n=e===`dark`;document.documentElement.dataset.theme=e,t.textContent=n?`☀`:`☾`,t.setAttribute(`aria-pressed`,n)}var d=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,f=/^\+?[\d\s()-]{9,}$/,p={name:e=>e.length<2?`Enter at least 2 characters`:``,firstName:e=>e.length<2?`Enter at least 2 characters`:``,lastName:e=>e.length<2?`Enter at least 2 characters`:``,email:e=>d.test(e)?``:`Enter a valid email, like you@example.com`,phone:e=>e===``||f.test(e)?``:`Enter a valid phone number`,subject:e=>e.length<3?`Enter at least 3 characters`:``,message:e=>e.length<10?`Enter at least 10 characters`:``,password:e=>e.length<8?`Password must be at least 8 characters`:``};function m(e){let t=e.name===`password`?e.value:e.value.trim(),n=p[e.name](t);return function(e,t){let n=e.parentElement.querySelector(`.Form_error`);n||(n=document.createElement(`span`),n.className=`Form_error`,e.after(n)),n.textContent=t,e.setAttribute(`aria-invalid`,t!==``)}(e,n),n===``}function h(e,t){let n=e.querySelector(`.Form_success`);n||(n=document.createElement(`p`),n.className=`Form_success`,n.setAttribute(`role`,`status`),e.append(n)),n.textContent=t}var g={home:function(){return`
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
  
      ${e()}
    `},courses:function(){return`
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

    `},course:function(){return`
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
    `},about:function(){return`
    <div class="Course_page_container">
      <h1 class="Left">About Skillbridge</h1>
      <p class="Right">
        Welcome to our platform, where we are passionate about empowering individuals to master the
        world of design and development. We offer a wide range of online courses designed to equip
        learners with the skills and knowledge needed to succeed in the ever-evolving digital
        landscape.
      </p>
    </div>

    <section class="About_section" id="achievements">
      <h2 class="About_section_title">Achievements</h2>
      <p class="About_section_text">
        Our commitment to excellence has led us to achieve significant milestones along our journey.
        Here are some of our notable achievements
      </p>
      <div class="About_cards">
        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/crown.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Trusted by Thousands</h3>
          <p class="About_card_text">
            We have successfully served thousands of students, helping them unlock
            their potential and achieve their career goals.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/medal.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Award-Winning Courses</h3>
          <p class="About_card_text">
            Our courses have received recognition and accolades in the industry for
            their quality, depth of content, and effective teaching methodologies.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/theatermasks.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Positive Student Feedback</h3>
          <p class="About_card_text">
            We take pride in the positive feedback we receive from our students, who
            appreciate the practicality and relevance of our course materials.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/bolt.shield.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Industry Partnerships</h3>
          <p class="About_card_text">
            We have established strong partnerships with industry leaders, enabling us
            to provide our students with access to the latest tools and technologies.
          </p>
        </div>
      </div>
    </section>

    <section class="About_section" id="goals">
      <h2 class="About_section_title">Our Goals</h2>
      <p class="About_section_text">
        At SkillBridge, our goal is to empower individuals from all backgrounds to thrive in the
        world of design and development. We believe that education should be accessible and
        transformative, enabling learners to pursue their passions and make a meaningful impact.
        <br />
        Through our carefully crafted courses, we aim to
      </p>
      <div class="About_cards">
        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/backpack.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Provide Practical Skills</h3>
          <p class="About_card_text">
            We focus on delivering practical skills that are relevant to the current
            industry demands. Our courses are designed to equip learners with the
            knowledge and tools needed to excel in their chosen field.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/book.closed.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Foster Creative Problem-Solving</h3>
          <p class="About_card_text">
            We encourage creative thinking and problem-solving abilities, allowing our
            students to tackle real-world challenges with confidence and innovation.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
            <img src="./assets/icon/puzzlepiece.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Promote Collaboration and Community</h3>
          <p class="About_card_text">
            We believe in the power of collaboration and peer learning. Our platform
            fosters a supportive and inclusive community where learners can connect,
            share insights, and grow together.
          </p>
        </div>

        <div class="About_card">
          <div class="About_card_icon">
           <img src="./assets/icon/light.beacon.max.fill.svg" alt="">
          </div>
          <h3 class="About_card_title">Stay Ahead of the Curve</h3>
          <p class="About_card_text">
            The digital landscape is constantly evolving, and we strive to stay at the
            forefront of industry trends. We regularly update our course content to
            ensure our students receive the latest knowledge and skills.
          </p>
        </div>
      </div>
    </section>

    <section class="About_cta">
      <img class="About_cta_image" src="./assets/icon/about/abstract.svg" alt="" />
      <div class="About_cta_content">
        <h2 class="About_cta_title">
          <span>Together</span>, let's shape the future of digital innovation
        </h2>
        <p class="About_cta_text">
          Join us on this exciting learning journey and unlock your potential in design and
          development.
        </p>
      </div>
      <button class="About_cta_btn" type="button" popovertarget="signup">Join Now</button>
    </section>
  `},pricing:function(){return`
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

    ${e()}
  `},contact:function(){return`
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
  `}},_=document.querySelector(`#app`);_.innerHTML=`
  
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
  
  <main id="route-outlet"></main>
  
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
    
  
    <div class="Popover" id="signup" popover>
        <form class="Popover_form" action="#">
          <button
            class="Popover_close"
            type="button"
            popovertarget="signup"
            popovertargetaction="hide"
          >
            ✕
          </button>
          <h2 class="Popover_title">Sign Up</h2>
          <label class="Popover_label">
            Name
            <input class="Popover_input" type="text" name="name" placeholder="Your name" required />
          </label>
          <label class="Popover_label">
            Email
            <input
              class="Popover_input"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label class="Popover_label">
            Password
            <input
              class="Popover_input"
              type="password"
              name="password"
              minlength="8"
              placeholder="Min. 8 characters"
              required
            />
          </label>
          <button class="Popover_submit" type="submit">Create Account</button>
          <p class="Popover_text">
            Already have an account?
            <button class="Popover_link" type="button" popovertarget="login">Login</button>
          </p>
        </form>
      </div>
      <div class="Popover" id="login" popover>
        <form class="Popover_form" action="#">
          <button
            class="Popover_close"
            type="button"
            popovertarget="login"
            popovertargetaction="hide"
          >
            ✕
          </button>
          <h2 class="Popover_title">Login</h2>
          <label class="Popover_label">
            Email
            <input
              class="Popover_input"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label class="Popover_label">
            Password
            <input
              class="Popover_input"
              type="password"
              name="password"
              placeholder="Your password"
              required
            />
          </label>
          <button class="Popover_submit" type="submit">Login</button>
          <p class="Popover_text">
            Don't have an account?
            <button class="Popover_link" type="button" popovertarget="signup">Sign Up</button>
          </p>
        </form>
      </div>
    
`,function(e){let t=document.querySelector(`#route-outlet`);if(!t)throw Error(`Елемент #route-outlet не знайдено`);t.innerHTML=e}((0,g[_.dataset.page])()),function(){let e=function(){let e=localStorage.getItem(l);return e===`light`||e===`dark`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}();u(e),document.querySelector(`.Theme_btn`).addEventListener(`click`,()=>{e=e===`dark`?`light`:`dark`,localStorage.setItem(l,e),u(e)})}(),document.querySelectorAll(`form`).forEach(function(e){let t=[...e.querySelectorAll(`input, textarea`)];e.noValidate=!0,e.addEventListener(`submit`,n=>{n.preventDefault(),h(e,``);let r=t.filter(e=>!m(e));r.length>0?r[0].focus():(e.reset(),h(e,`Thank you! The form is filled in correctly.`))}),e.addEventListener(`input`,e=>{e.target.getAttribute(`aria-invalid`)===`true`&&m(e.target)})}),function(){let e=document.querySelector(`#currency`);if(!e)return;let t=document.querySelector(`.Pricing_status`);document.querySelectorAll(`.Pricing_tab`).forEach(e=>{e.addEventListener(`click`,()=>function(e){i=e.dataset.period,document.querySelectorAll(`.Pricing_tab`).forEach(t=>{t.classList.toggle(`Pricing_tab_active`,t===e)}),s()}(e))}),e.addEventListener(`change`,()=>c(e,t));let r=localStorage.getItem(n);r&&r!==`USD`&&(e.value=r,c(e,t))}();