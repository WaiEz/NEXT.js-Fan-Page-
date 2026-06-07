export default function Home() {
  return (
    // This wrapper centers the content and gives the page a gray background.
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-200 text-red-500">
      <div>
        {}
        <h1 className="text-6xl font-serif hidden sm:flex">Notes</h1>
      </div>
      <p>Write what you think about Strawhats.....</p>

      <textarea
        className="w-full max-w-3xl h-64 p-4 border border-yellow-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Write your notes here..."
      />
    </div>
  );
}
