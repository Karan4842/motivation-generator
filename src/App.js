import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [thought, setThought] = useState("Loading inspiration... ✨");
  const [author, setAuthor] = useState("");
  const [bgImage, setBgImage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchThought = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.realinspire.live/v1/quotes/random");
      if (!response.ok) throw new Error("API error");
      const data = await response.json();
      const quoteObj = data[0];
      setThought(quoteObj.content);
      setAuthor(quoteObj.author);

      // Change background on each new thought
      setBgImage(
        `https://source.unsplash.com/random/1600x900/?inspiration,motivation,nature,sky&sig=${Math.random()}`
      );
    } catch (error) {
      setThought("⚠️ Failed to fetch motivational quote. Try again!");
      setAuthor("");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchThought();

    // 🔄 Optional: auto-refresh every 15s
    const interval = setInterval(() => {
      fetchThought();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="App"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="overlay"></div>
      <div className="card">
        <h1 className="title">🌟 Motivational Thought Generator 🌟</h1>

        {loading ? (
          <p className="loading">⏳ Fetching inspiration...</p>
        ) : (
          <>
            <p key={thought} className="thought fade-in">
              “{thought}”
            </p>
            {author && <p className="author">— {author}</p>}
          </>
        )}

        <button className="btn" onClick={fetchThought} disabled={loading}>
          {loading ? "Loading..." : "Inspire Me 🚀"}
        </button>
      </div>
    </div>
  );
}

export default App;
