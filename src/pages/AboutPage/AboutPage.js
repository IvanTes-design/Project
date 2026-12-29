import './AboutPage.scss';

export function AboutPage() {
  return /*html*/ `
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
  `;
}
