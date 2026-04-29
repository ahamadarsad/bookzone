import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./BookCard.css";

const BookCard = ({ book }) => {
  const { addToCart } = useContext(CartContext);
  const [clicked, setClicked] = useState(false);

  const navigate = useNavigate();  // <-- add this

  const handleAdd = () => {
    addToCart(book);
    setClicked(true);

    setTimeout(() => {
      setClicked(false);
      navigate("/cart");   // <-- go to cart page after animation
    }, 800);
  };

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />

      <h4>{book.title}</h4>
      <p className="price">₹{book.price}</p>

      <button
        className={clicked ? "add-btn clicked" : "add-btn"}
        onClick={handleAdd}
      >
        {clicked ? "✔ Added!" : "Add to Cart"}
      </button>
    </div>
  );
};

export default BookCard;
