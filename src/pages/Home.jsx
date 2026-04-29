import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import banimg from "../assets/Book-baner.webp";
import categories from "../data/CategoriesData.js";

const Home = () => {
  return (
    <div className="home-container">

      {/* ---------------- Banner Section ---------------- */}
      <div className="banner-section">
        <img
          src={banimg}
          alt="Welcome Banner"
          className="banner-img"
        />
      </div>

      {/* ---------------- Categories Section ---------------- */}
      <section className="category-section">
        <h2 className="section-title">Explore Our Categories</h2>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/books?category=${encodeURIComponent(cat.name)}`}
              className="category-card"
              key={cat.id}
            >
              <img src={cat.img} alt={cat.name} />
              <p>{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Books  */}
      <section className="featured-books">
        <h2>Featured Books</h2>
        <div className="books-container">
          <div className="book-card">
            <img src="/Featured-Book/The Power of Habit.avif" alt="The Power of Habit" />
            <h3>The Power of Habit</h3>
            <p>$9.99</p>
            <button>Add to Cart</button>
          </div>

          <div className="book-card">
            <img src="/Featured-Book/Atomic Habits.avif" alt="Atomic Habits" />
            <h3>Atomic Habits</h3>
            <p>$12.99</p>
            <button>Add to Cart</button>
          </div>

          <div className="book-card">
            <img src="/Featured-Book/Wings of Fire.jpeg" alt="Wings of Fire" />
            <h3>Wings of Fire</h3>
            <p>$8.99</p>
            <button>Add to Cart</button>
          </div>

          <div className="book-card">
            <img src="/Featured-Book/Rich Dad Poor Dad.avif" alt="Rich Dad Poor Dad" />
            <h3>Rich Dad Poor Dad</h3>
            <p>$10.99</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews">
        <h2>What Our Readers Say</h2>
        <div className="reviews-container">

          <div className="review-card">
            <p>"BookZone is my favorite place to find new books! Great quality and fast delivery."</p>
            <h4>— Arjun M.</h4>
            <div className="stars">⭐⭐⭐⭐⭐</div>
          </div>

          <div className="review-card">
            <p>"Amazing variety of books, and I love their customer support. Highly recommended!"</p>
            <h4>— Priya R.</h4>
            <div className="stars">⭐⭐⭐⭐</div>
          </div>

          <div className="review-card">
            <p>"The website is easy to use, and the books are always packed beautifully!"</p>
            <h4>— Karthik S.</h4>
            <div className="stars">⭐⭐⭐⭐</div>
          </div>

          <div className="review-card">
            <p>"Fast delivery and excellent packaging. I’ve ordered 5 books so far — all perfect!"</p>
            <h4>— Divya K.</h4>
            <div className="stars">⭐⭐⭐⭐</div>
          </div>

          <div className="review-card">
            <p>"The best online bookstore for students. Affordable and reliable every time."</p>
            <h4>— Manoj R.</h4>
            <div className="stars">⭐⭐⭐⭐⭐</div>
          </div>

          <div className="review-card">
            <p>"Beautiful website with great book recommendations. My kids love it too!"</p>
            <h4>— Sneha L.</h4>
            <div className="stars">⭐⭐⭐⭐</div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
