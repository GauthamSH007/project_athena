export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-6">

      <h1 className="text-6xl font-bold mb-6 leading-tight">
        RSET NDLI PRESENTS
        <br />
        The Ghost Protocol
      </h1>

      <p className="text-xl text-gray-500 max-w-2xl">
        Offline Digital Escape Room Platform built for Techshethra.
      </p>

      <div className="mt-10 flex gap-4">

        <button className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
          Get Started
        </button>

        <button className="px-8 py-3 rounded-lg border hover:bg-gray-100 transition">
          Learn More
        </button>

      </div>

    </section>
  );
}