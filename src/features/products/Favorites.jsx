import { useFavorites } from "./hooks/useFavorites";
import { useProducts } from "./hooks/useProducts";
import ProductCard from "./components/ProductCard";
const Favorites = () => {
  const { isInFavoriteList } = useFavorites();
  const { products } = useProducts();
  const favorites = products.filter((p) => isInFavoriteList(p.id));
  return (
    <main id="favorites" className="dashboard-main">
      <h1 className="page-head">Favorites</h1>
      {favorites.length > 0 ? (
        <div className="flex gap-5 flex-wrap justify-center mt-4">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted text-lg">
            Your favorites list is empty.
          </p>
        </div>
      )}
    </main>
  );
};

export default Favorites;
