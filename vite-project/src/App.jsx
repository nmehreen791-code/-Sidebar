import React, { useState } from "react";
import { blogPosts } from "./data";
import BlogCard from "./BlogCard";
import "./App.css";

const App = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const postsPerPage = 3;

  const filteredPosts = blogPosts
    .filter((post) => category === "All" || post.category === category)
    .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()));

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (page - 1) * postsPerPage,
    page * postsPerPage
  );

  const categories = ["All", "Tech", "Travel", "Food"];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="custom-header">
        <h1 className="logo">My Personal Blog</h1>
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </header>

      {/* Navigation */}
      <nav className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => {
              setCategory(cat);
              setPage(1);
            }}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Blog Cards */}
      <section className="grid">
        {paginatedPosts.length > 0 ? (
          paginatedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))
        ) : (
          <p className="col-span-full text-center text-red-500 font-semibold">
            No posts found.
          </p>
        )}
      </section>

     <div className="pagination">
  {[1, 2].map((pageNum) => (
    <button
      key={pageNum}
      onClick={() => setPage(pageNum)}
      className={page === pageNum ? "active" : ""}
    >
      {pageNum}
    </button>
  ))}
</div>


      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <h2>My Personal Blog</h2>
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
        <div className="footer-socials">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>
      </footer>
    </div>
  );
};

export default App;
