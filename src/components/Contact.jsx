import emailjs from "emailjs-com";
import { useRef } from "react";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          alert("Message sent successfully!");
      }, (error) => {
          alert("Failed to send message, try again.");
      });
  };

  return (
    <section id="contact" className="py-20 px-8 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h2 className="text-4xl font-bold mb-10 text-center">Contact Me</h2>
      <form ref={form} onSubmit={sendEmail} className="max-w-xl mx-auto flex flex-col gap-5">
        <input type="text" name="name" placeholder="Your Name" required className="p-3 rounded border border-gray-300 dark:border-gray-700"/>
        <input type="email" name="email" placeholder="Your Email" required className="p-3 rounded border border-gray-300 dark:border-gray-700"/>
        <textarea name="message" placeholder="Your Message" rows="5" required className="p-3 rounded border border-gray-300 dark:border-gray-700"/>
        <button type="submit" className="bg-blue-500 text-white p-3 rounded font-bold hover:bg-blue-600 transition">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
