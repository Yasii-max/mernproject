 function Contact() {
  return (
    <section className="contact">
      <h1>Contact Us</h1>
      <p>Have questions or feedback? We'd love to hear from you.</p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea
          placeholder="Write your message..."
          rows="6"
        ></textarea>

        <button>Send Message</button>
      </form>
    </section>
  );
}

export default Contact;