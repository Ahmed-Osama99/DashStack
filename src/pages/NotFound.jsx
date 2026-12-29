import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";

const NotFound = () => (
  <>
    <PageHead title="Page not found" />
    <div className="px-4 md:px-8">
      <p className="mb-5 text-muted">There is nothing at this address.</p>
      <Link to="/" className="btn btn-primary">
        Go to Today
      </Link>
    </div>
  </>
);

export default NotFound;
