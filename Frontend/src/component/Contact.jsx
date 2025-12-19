import "../contact.css";

function Contact() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5">Contact Us</h2>
        <p className="text-muted fs-5">
          Have questions or feedback? We’d love to hear from you.
        </p>
      </div>
      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <div className="contact-card shadow-hover text-center p-4">
            <h5 className="mb-2">📧 Email</h5>
            <p className="text-muted">support@bookscape.com</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="contact-card shadow-hover text-center p-4">
            <h5 className="mb-2">📞 Phone</h5>
            <p className="text-muted">+91 98765 43210</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="contact-card shadow-hover text-center p-4">
            <h5 className="mb-2">📍 Location</h5>
            <p className="text-muted">India</p>
          </div>
        </div>
      </div>
      <div className="row justify-content-center mt-5">
        <div className="col-md-8">
          <div className="contact-form-card shadow-hover p-4">
            <h4 className="mb-4 text-center">Send us a message</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your message"
                ></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="btn btn-dark px-5 py-2">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Contact;
