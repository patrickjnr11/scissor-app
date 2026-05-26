import Navbar from "../components/Navbar";

import ShortenForm from "../components/ShortenForm";

function Home() {
  return (
    <div className="container">
      <Navbar />

      <div className="card">
        <h1>Scissor URL Shortener</h1>

        <p style={{ marginTop: "10px" }}>
          Shorten long URLs instantly.
        </p>

        <ShortenForm />
      </div>
    </div>
  );
}

export default Home;