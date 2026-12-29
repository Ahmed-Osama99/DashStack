import { useSearchParams } from "react-router-dom";
import ProductCard from "./components/ProductCard";
import TablePagination from "../../components/TablePagination";
import { useProducts } from "./hooks/useProducts";
import { usePagination } from "../../hooks/usePagination";

const Products = () => {
  const { products } = useProducts();
  const [params] = useSearchParams();
  const query = params.get("q")?.trim() ?? "";
  const matches = products.filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
  );

  const { pageData, startIndex, nextPage, prevPage, endOfPage, totalItems } =
    usePagination(matches, 9);

  return (
    <main id="products" className="dashboard-main">
      <h1 className="page-head">
        {query ? `Results for "${query}"` : "Products"}
      </h1>
      <div className="flex gap-5 flex-wrap justify-center mt-4">
        {pageData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <TablePagination
        startIndex={startIndex}
        endOfPage={endOfPage}
        totalItems={totalItems}
        prevPage={prevPage}
        nextPage={nextPage}
      />
    </main>
  );
};

export default Products;
