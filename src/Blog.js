import React from 'react';
import './Blog.css'; // Importing external styles

const Blog = () => {
  // Static blog data
  const title = "10 Tips for Effective Time Management";
  const author = "John Doe";
  const description = "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  const image = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80";

  // Inline styles
  const containerStyle = {
    backgroundColor: '#f9f9f9',
  };

  const titleStyle = {
    color: '#2c3e50',
    fontSize: '24px',
    marginBottom: '10px',
  };

  const authorStyle = {
    color: '#7f8c8d',
    fontSize: '16px',
    fontStyle: 'italic',
    marginBottom: '15px',
  };

  const descriptionStyle = {
    color: '#34495e',
    fontSize: '16px',
    lineHeight: '1.5',
  };

  return (
    <div className="blog-container" style={containerStyle}>
      <img src={image} alt="Blog thumbnail" className="blog-image" />
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default Blog;