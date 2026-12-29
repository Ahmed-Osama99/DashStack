import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Notice from "./components/Notice";
import Today from "./pages/Today";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-dvh pb-20 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:pb-0">
      <Sidebar />
      <main className="min-w-0 pb-12">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/products" element={<Products />} />
          {/* pages from the previous version */}
          <Route path="/stock" element={<Navigate to="/products" replace />} />
          <Route
            path="/favorites"
            element={<Navigate to="/products?show=starred" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Notice />
    </div>
  );
}

export default App;
