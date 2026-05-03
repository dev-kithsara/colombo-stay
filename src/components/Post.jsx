import React from "react";
import "./Post.css";

function Post() {
  const posts = [
    {
      id: 1,
      title: "Single Room Available - Colombo 05",
      description:
        "Fully furnished single room with WiFi, attached bathroom, and meals included.",
      price: "LKR 25,000 / month",
      contact: "0771234567",
    },
    {
      id: 2,
      title: "Shared Room Near University",
      description:
        "2 bed shared room, walking distance to university. Safe environment.",
      price: "LKR 15,000 / month",
      contact: "0769876543",
    },
    {
      id: 3,
      title: "Luxury Boarding House",
      description:
        "AC rooms, security, food included, and study area available.",
      price: "LKR 40,000 / month",
      contact: "0755555555",
    },
  ];

  return (
    <div className="post-container">
      <h1 className="post-heading">Available Boarding Posts 🏠</h1>

      <div className="post-grid">
        {posts.map((post) => (
          <div className="post-card" key={post.id}>
            <h2>{post.title}</h2>
            <p className="desc">{post.description}</p>
            <p className="price">{post.price}</p>
            <p className="contact">📞 {post.contact}</p>

            <button className="btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Post;