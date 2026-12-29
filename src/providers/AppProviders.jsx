import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "../context/ThemeContext";
import { ProductsProvider } from "../features/products/context/ProductsContext";
import { FavoritesProvider } from "../features/products/context/FavoritesContext";
import { FiltersProvider } from "../features/orders/context/FiltersContext";

const AppProviders = ({ children }) => {
  return (
    <ThemeProvider>
      <ProductsProvider>
        <FavoritesProvider>
          <FiltersProvider>
            <BrowserRouter basename="/DashStack">{children}</BrowserRouter>
          </FiltersProvider>
        </FavoritesProvider>
      </ProductsProvider>
    </ThemeProvider>
  );
};

export default AppProviders;
