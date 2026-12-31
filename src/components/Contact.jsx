import "./Contact.css";

const contactEmail = "hello@dsfashion.com";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = `DS Fashion inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <div className="contact-copy">
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="section-title">We'd Love to Hear From You</h2>
          <p className="section-description">
            Have a question about our collection or need help with an order?
            Our team will be happy to help.
          </p>

          <div className="contact-details">
            <div>
              <span>Email</span>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div>
              <span>Instagram</span>
              <a
                href="https://www.instagram.com/dsfashion"
                target="_blank"
                rel="noreferrer"
              >
                @dsfashion
              </a>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button className="contact-btn" type="submit">
            Send a message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
