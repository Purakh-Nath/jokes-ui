import { useEffect, useState } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchJokes = async (pageNum = 1) => {
    try {
      setLoading(true);

      const url = `https://api.freeapi.app/api/v1/public/randomjokes?limit=10&page=${pageNum}`;

      const res = await fetch(url);
      const data = await res.json();

      setJokes(data.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJokes(page);
  }, [page]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
        Loading jokes...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">

      {/* Header */}
      <div className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
        <h1 className="text-xl font-semibold">Jokes Viewer 😂</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Page {page}
        </p>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="bg-zinc-800 px-3 py-1 rounded"
        >
          Prev
        </button>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="bg-zinc-800 px-3 py-1 rounded"
        >
          Next
        </button>
      </div>


      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {jokes.map((joke) => (
          <div
            key={joke.id}
            className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:scale-[1.02] transition"
          >
            <p className="text-sm text-zinc-200">
              {joke.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;