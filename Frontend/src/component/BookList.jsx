import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Footer.css";

const BookList = () => {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [cart, setCart] = useState([]);
  const fetchBooks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:7773/api/books/get");
      const data = await response.json();
      setBook(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchBooks();
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);
  const addToCart = (item) => {
    try {
      const updated = [...cart, item];
      setCart(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
      toast.success("Book added to cart!", {
        position: "top-center",
      });
    } catch (error) {
      toast.error("Failed to add book!", {
        position: "top-right",
      });
    }
  };
  const filteredBooks = book
    .filter((b) => b.name.toLowerCase().includes(search.toLowerCase()))
    .filter((b) => (category === "All" ? true : b.category === category))
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.ratings - a.ratings;
      return 0;
    });
  if (loading) {
    return (
      <>
        <ToastContainer />
        <div className="text-center mt-5">
          <div className="spinner-border text-danger" role="status"></div>
          <p>Loading Books...</p>
        </div>
      </>
    );
  }
  return (
    <div className="bg-secondary">
      <ToastContainer />
      <div className="container mt-4">
        <h2 className="text-center mb-4 fw-bold text-white pt-4">
          Gallery of Knowledge
        </h2>
        <div className="row mb-4">
          <div className="col-md-4  ">
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select shadow-sm  bg-dark text-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Business">Business</option>
              <option value="Fiction">Fiction</option>
              <option value="Art-and-Creativity">Art-and-Creativity</option>
              <option value="Investment">Investment</option>
              <option value="Technology">Technology</option>
              <option value="Non-fiction">Non-fiction</option>
              <option value="Self-help">Self-help</option>
              <option value="Self-Development">Self-Development</option>
              <option value="Finance">Finance</option>
              <option value="Novel">Novel</option>
            </select>
          </div>
          <div className="col-md-4">
            <select
              className="form-select shadow-sm  bg-dark  text-white"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
        <div className="row g-4">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((bookItem) => (
              <div key={bookItem._id} className="col-md-4 col-sm-6">
                <div className="card shadow-sm border-0 h-100">
                  <img
                    src={bookItem.image}
                    alt={bookItem.title}
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <div className="card-body ">
                    <h5 className="card-title  text-danger">{bookItem.name}</h5>
                    <p className="card-text">{bookItem.description}</p>
                    <h6 className="text-muted">
                      Category: {bookItem.category}
                    </h6>
                    <p className="text-dark fw-semibold">
                      Author: {bookItem.author}
                    </p>
                    <p className="text-warning fw-bold">
                      Rating: ⭐ {bookItem.ratings}
                    </p>
                    <p className="text-info">
                      Published: {bookItem.publishDate}
                    </p>
                    <h5 className="text-success">₹{bookItem.price}</h5>
                    <button
                      className="btn btn-dark mt-2 w-100"
                      onClick={() => addToCart(bookItem)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No Books Available</p>
          )}
        </div>
      </div>
    </div>
  );
};
export default BookList;
