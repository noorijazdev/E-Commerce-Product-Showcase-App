import { Link } from "react-router-dom";

function ProductCard({ product, index }) {
  return (
    <div className="card pcard">
      <img src={product.url} alt={product.name} className="pimg" />
      <h2 className="pname">{product.name}</h2>
      <p className="pprice">Rs. {product.price}</p>
      <Link to={`/product/${index}`}>
        <button className="view-btn">View</button>
      </Link>
    </div>
  );
}

export default ProductCard;
