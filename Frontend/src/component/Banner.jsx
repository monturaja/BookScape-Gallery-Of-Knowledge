import Carousel from "react-bootstrap/Carousel";

function Banner() {
  return (
    <Carousel fade>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://files.vlad.studio/joy/googlelibrary/preview/1280x800.jpg"
          alt="First slide"
          style={{ maxHeight: "500px", objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>Explore Our Collection</h3>
          <p className="text mb-5 justify">
            Discover thousands of books across every genre. From timeless
            classics to modern bestsellers, there something for every reader.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://wallpapers.com/images/hd/vintage-aesthetic-stacked-antique-novels-book-cover-tnx66d59nt7ckczg.jpg"
          alt="Second slide"
          style={{ maxHeight: "500px", objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>Anytime , Anywhere</h3>
          <p className="text mb-5">
            Access your favorite books online or offline. Our library brings
            knowledge and imagination right to your fingertips.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.wallpaperscraft.com/image/single/library_books_shelves_232273_3840x2160.jpg"
          alt="Third slide"
          style={{ maxHeight: "500px", objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>Join the Community</h3>
          <p className="text mb-5">
            Connect with fellow readers, share reviews, and discover new
            favorites. Your next great read is just a click away.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}
export default Banner;
