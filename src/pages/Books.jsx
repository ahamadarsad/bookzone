import React, { useState, useEffect, useContext } from "react";
import "./Book.css";
import booksData from "../data/AllBooks";
import { CartContext } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Books() {

    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();
    const location = useLocation();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const categories = [
        "All",
        "Motivational",
        "Comics",
        "Government Exam",
        "Tamil Fun",
        "Kids Books"
    ];

 
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const selectedCategory = params.get("category");

        if (selectedCategory) {
            setFilter(selectedCategory);
        }
    }, [location.search]);

    // Filter Books
    const filteredBooks = booksData.filter((book) => {
        const matchesCategory = filter === "All" || book.category === filter;
        const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleAddToCart = (book) => {
        addToCart(book);
        navigate("/cart"); 
    };

    return (
        <div className="books-page">

            <h1 className="books-title">All Books Collection</h1>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search for a book..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="filter-buttons">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={filter === cat ? "active" : ""}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="books-grid">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map((book) => (
                        <div className="book-card" key={book.id}>
                            <img src={book.img} alt={book.title} />
                            <h3>{book.title}</h3>
                            <p>₹{book.price}</p>

                            <button onClick={() => handleAddToCart(book)}>
                                Add to Cart
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="no-books">No books found!</p>
                )}
            </div>
        </div>
    );
}
