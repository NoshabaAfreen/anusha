export default function Contact() {
  return (
    <section className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-blue-600 text-center">Contact Me</h2>
      <p className="text-center text-gray-700">
        Have a question or want to collaborate? Fill out the form below!
      </p>
      <form className="space-y-4 bg-white shadow-lg rounded-2xl p-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
