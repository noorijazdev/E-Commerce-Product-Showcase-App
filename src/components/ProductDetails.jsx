import { useParams, Link } from "react-router-dom";

function ProductDetails({ products }) {
  const { id } = useParams();
  const product = products[id];

  if (!product) {
    return <h2 className="center">Product not found!</h2>;
  }

  return (
    <div className="card detail">
      <img src={product.url} alt={product.name} className="detail-img" />
      <h1 className="detail-title">{product.name}</h1>
      <p className="detail-price">Rs. {product.price}</p>
      <p className="detail-desc">{product.description}</p>
      <Link to="/">
        <button className="view-btn mt-16">Back to Home</button>
      </Link>
    </div>
  );
}

export default ProductDetails;
