import { imageUrl } from "../lib/shop";

// decorative: the product name is always written next to it
const ProductThumb = ({ product, className = "h-11 w-11" }) =>
  product ? (
    <img
      src={imageUrl(product.image)}
      alt=""
      className={`shrink-0 rounded ${className}`}
    />
  ) : (
    <span className={`shrink-0 rounded bg-sunken ${className}`} />
  );

export default ProductThumb;
