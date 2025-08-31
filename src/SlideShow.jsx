import React, { useEffect } from "react";

function SlideShow() {
  useEffect(() => {
    import("bootstrap/dist/css/bootstrap.min.css");
    import("bootstrap/dist/js/bootstrap.bundle.min");
  }, []);

  return (
    <div>
      <style>
        {`
          .custom-carousel {
            max-width: 80%;
            min-width: 1000px;  /* Set to your desired width */
            margin: 0 auto;  /* Center it horizontally */
            margin-bottom: 30px;
          }
        `}
      </style>
      <div
        id="carouselExampleControls"
        className="carousel slide custom-carousel"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img className="d-block w-100" src="icons/slide1.png" alt="First slide" />
          </div>
          <div className="carousel-item">
            <img className="d-block w-100" src="icons/slide2.png" alt="Second slide" />
          </div>
          <div className="carousel-item">
            <img className="d-block w-100" src="icons/slide3.png" alt="Third slide" />
          </div>
        </div>

        <a
          className="carousel-control-prev"
          href="#carouselExampleControls"
          role="button"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="sr-only"></span>
        </a>
        <a
          className="carousel-control-next"
          href="#carouselExampleControls"
          role="button"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="sr-only"></span>
        </a>
      </div>
    </div>
  );
}

export default SlideShow;
