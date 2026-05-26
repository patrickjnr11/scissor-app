import { useState } from "react";

import Navbar from "../components/Navbar";

import { mockLinks } from "../data/mockLinks";

function Dashboard() {
  const [search, setSearch] = useState("");

  const filteredLinks = mockLinks.filter((link) =>
    link.originalUrl
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Navbar />

      <div className="card">
        <h1>Dashboard</h1>

        <p style={{ marginTop: "10px" }}>
          Manage your shortened links.
        </p>

        <input
          type="text"
          placeholder="Search links..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="input"
          style={{ marginTop: "20px" }}
        />

        {filteredLinks.length === 0 ? (
          <p>No links found.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Original URL</th>

                <th>Short URL</th>

                <th>Clicks</th>

                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {filteredLinks.map((link) => (
                <tr key={link.id}>
                  <td>{link.originalUrl}</td>

                  <td>{link.shortUrl}</td>

                  <td>{link.clicks}</td>

                  <td>{link.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;