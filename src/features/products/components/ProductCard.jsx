import { useFavorites } from "../hooks/useFavorites";
import { useProducts } from "../hooks/useProducts";
import { faHeart, faHeartCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ProductCard = ({ product }) => {
  const { toggleFavoriteList, isInFavoriteList } = useFavorites();
  const { setEditingProduct } = useProducts();
  const isFavorite = isInFavoriteList(product.id);

  return (
    <div className="w-[300px] max-w-full bg-card overflow-hidden rounded-lg transition duration-300 hover:-translate-y-2">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-details relative p-4 md:p-6">
        <h2>{product.name}</h2>
        <span className="text-primary block mt-2">${product.price}</span>
        <p className="rate">
          {product.rating} <span className="total-rates">(100)</span>
        </p>
        <button
          className={`absolute top-6 right-5 px-2 py-1 rounded-full cursor-pointer transition-colors ${
            isFavorite ? "text-red-500 bg-card" : "bg-border text-white"
          }`}
          onClick={() => toggleFavoriteList(product)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <FontAwesomeIcon icon={isFavorite ? faHeart : faHeartCirclePlus} />
        </button>
      </div>
      <button
        onClick={() => setEditingProduct(product)}
        className="mx-4 mb-4 md:mx-6 md:mb-6 w-fit bg-border px-4 py-2 cursor-pointer rounded-lg">
        Edit product
      </button>
    </div>
  );
};

export default ProductCard;
