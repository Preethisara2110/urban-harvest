function ProductCard({ item }) {

  return (

    <div className="product-card">

      <img
        src={item.image}
        alt={item.name}
        className="product-image"
      />

      <div className="product-details">

        <h2>{item.name}</h2>

        <p className="price">
          ₹ {item.price}
        </p>

        <button className="status-btn">
          {item.status}
        </button>

      </div>

    </div>

  );
}

export default ProductCard;