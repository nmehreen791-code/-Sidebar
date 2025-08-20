import React from "react";
import "./App.css";

const BlogCard = ({ post }) => {
  return (
    <div className="blog-card">
      <img src={post.image} alt={post.title} />
      <div className="content">
        <h3 className="title">{post.title}</h3>
        <p className="description">{post.description}</p>
        <p className="date">{post.date}</p>
      </div>
    </div>
  );
};

export default BlogCard;
