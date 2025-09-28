export default function ChinaPage() {
  const facts = [
    "China is the most populous country in the world with over 1.4 billion people.",
    "The Great Wall of China is over 21,000 kilometers long.",
    "Beijing is the capital city, while Shanghai is the largest city.",
    "China invented paper, printing, gunpowder, and the compass.",
    "The Chinese New Year is the most important traditional festival.",
    "Mandarin Chinese is the most spoken language in the world.",
    "The Giant Panda is native to China.",
    "China has the world’s fastest high-speed rail network.",
    "The Forbidden City in Beijing has over 9,000 rooms.",
    "China’s economy is the second largest in the world.",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative w-full h-72">
        <img
          src="https://images.unsplash.com/photo-1534683975274-74e9c1d4e1e3?auto=format&fit=crop&w=1600&q=80"
          alt="Great Wall of China"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            🇨🇳 Explore China
          </h1>
        </div>
      </section>

      {/* Facts Section */}
      <section className="max-w-4xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Interesting Facts About China
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          {facts.map((fact, index) => (
            <li
              key={index}
              className="p-4 bg-white rounded-lg shadow hover:shadow-md transition"
            >
              {index + 1}. {fact}
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-600 border-t mt-10">
        © {new Date().getFullYear()} China Info Page. All rights reserved.
      </footer>
    </main>
  );
}
