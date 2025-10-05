export default function Home() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-blue-600">Welcome to My Website</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        This site is built using <strong>Next.js 15</strong>, <strong>TypeScript</strong>, 
        and <strong>TailwindCSS</strong>.
      </p>
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Modern</h3>
          <p>Using Next.js App Router and server components.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Responsive</h3>
          <p>Styled beautifully with Tailwind for all screen sizes.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-2">Type-safe</h3>
          <p>TypeScript ensures clean, bug-free code.</p>
        </div>
      </div>
    </section>
  );
}
