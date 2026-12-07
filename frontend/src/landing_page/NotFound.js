import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center justify-content-center">
        <div className="col-12 col-md-8">
          <h1 className="mt-5">404 Not Found</h1>
          <p className="text-muted mb-4">
            Sorry, the page you are looking for does not exist.
          </p>
          <Link to="/" className="btn btn-primary px-4">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
