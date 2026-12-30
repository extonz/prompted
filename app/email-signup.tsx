const RSVP_URL = 'https://hackclub.rsvp/prompted'

export function EmailSignup() {
  return (
    <div className="signup-wrap" id="join">
      <form className="signup-form" action={RSVP_URL} method="get">
        <label className="sr-only" htmlFor="rsvp-email">Your email</label>
        <input
          className="signup-input"
          id="rsvp-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <button className="signup-button" type="submit">Let's go</button>
      </form>
      <p className="signup-note">Drop your email and we'll send you over to the RSVP form. Easy.</p>
    </div>
  )
}
