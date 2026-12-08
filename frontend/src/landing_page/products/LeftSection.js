import React from "react";

function ActionLink({ href, children, style }) {
  const isExternal = href && href.startsWith("http");
  return (
    <a
      href={href || "/signup"}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      style={style}
    >
      {children}
    </a>
  );
}

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-6 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-12 col-lg-6 p-4 p-lg-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="d-flex flex-wrap gap-4">
            <ActionLink href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo&nbsp;
              <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
            </ActionLink>
            <ActionLink href={learnMore} style={{ textDecoration: "none" }}>
              Learn More&nbsp;
              <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
            </ActionLink>
          </div>
          <div className="mt-4 d-flex flex-wrap gap-4 align-items-center">
            <a href={googlePlay} target="_blank" rel="noreferrer">
              <img src="/media/googlePlayBadge.svg" alt="Get it on Google Play" />
            </a>
            <a href={appStore} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <img src="/media/appstoreBadge.svg" alt="Download on the App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
