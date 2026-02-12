import { useState } from "react";

function Card({ image, title, description, price, rating }) {
  const [liked, setLiked] = useState(false);

  const handleClick = () => {
    alert(`You clicked on "${title}"`);
  };

  return (
    <div
      style={styles.card}
      className="card"
      onClick={handleClick} // Card click handler
    >
      {/* Heart Icon */}
      <span
        style={{
          ...styles.heart,
          color: liked ? "red" : "#999",
        }}
        onClick={(e) => {
          e.stopPropagation(); // Prevent card click when heart clicked
          setLiked(!liked);
        }}
      >
        ❤️
      </span>

      <img src={image} alt={title} style={styles.image} />

      <h2>{title}</h2>
      <p>{description}</p>

      <div style={styles.rating}>{"⭐".repeat(rating)}</div>

      <h3>${price}</h3>

      <button
        style={styles.button}
        onClick={(e) => {
          e.stopPropagation(); // Prevent card click when button clicked
          alert(`Buying "${title}" for $${price}`);
        }}
      >
        Buy Now
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    textAlign: "center",
    background: "#fff",
    transition: "all 0.3s ease",
    position: "relative",
    cursor: "pointer", // Show hand cursor
  },

  heart: {
    position: "absolute",
    top: "10px",
    right: "10px",
    fontSize: "22px",
    cursor: "pointer",
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },

  rating: {
    color: "#f59e0b",
    margin: "5px 0",
    fontSize: "18px",
  },

  button: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Card;
