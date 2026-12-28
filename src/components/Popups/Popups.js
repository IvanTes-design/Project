import "./Popups.scss"

export function Popups(){
    return /*html*/ `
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
    `;
}
