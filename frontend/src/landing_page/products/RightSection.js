import React from "react";

function RightSection({ imageURL, productName, productDescription, learnMore }) {
  const isExternal = learnMore && learnMore.startsWith("http");
  return (
    <div className="container mt-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-6 p-4 p-lg-5 order-2 order-lg-1">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a
              href={learnMore || "/products"}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              style={{ textDecoration: "none" }}
            >
              Learn More&nbsp;
              <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center order-1 order-lg-2">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
