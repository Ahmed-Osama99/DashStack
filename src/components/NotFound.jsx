import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="dashboard-main text-center py-20">
    <h1 className="page-head">Page not found</h1>
    <Link to="/" className="text-primary mt-4 inline-block">
      Back to dashboard
    </Link>
  </main>
);

export default NotFound;
