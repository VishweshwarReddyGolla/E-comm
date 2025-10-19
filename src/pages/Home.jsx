
import Slider from "react-slick";
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [trending, setTrending] = useState([]);

  const carouselItems = [
    {
      id: 1,
      title: "Discover Amazing Electronics Deals",
      subtitle: "Top brands at unbeatable prices!",
      image: "https://cdn.pixabay.com/photo/2017/10/19/11/50/online-2862904_1280.jpg",
      link: "/products"
    },
    {
      id: 2,
      title: "Trendy Fashion Collections",
      subtitle: "Upgrade your wardrobe with latest trends",
      image: "https://cdn.pixabay.com/photo/2016/03/27/20/57/fashion-1283863_1280.jpg",
      link: "/products"
    },
    {
      id: 3,
      title: "Exclusive Home Appliances Offers",
      subtitle: "Modernize your home with smart devices",
      image: "https://cdn.pixabay.com/photo/2015/03/26/09/54/fridge-690325_1280.jpg",
      link: "/products"
    }
  ];
    const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=6')
      .then(res => res.json())
      .then(data => {
        setTrending(data);
      })
      .catch(console.error);
  }, []);
  return (
    <>
    <section className="carousel-section">
      <Slider {...settings}>
        {carouselItems.map((item) => (
          <div key={item.id} className="carousel-slide">
            <div className="carousel-content">
              <h1 className="carousel-title">{item.title}</h1>
              <p className="carousel-subtitle">{item.subtitle}</p>
              <Link to={item.link}>
                <button className="carousel-btn">Shop Now</button>
              </Link>
            </div>
            <div className="carousel-image">
              <img src={item.image} alt={item.title} />
            </div>
          </div>
        ))}
      </Slider>
    </section>
    <section className="trending-section">
        <h2 className="section-title">🔥 Trending Products</h2>
        <div className="trending-cards">
          {trending.length === 0 ? (
            <p>Loading...</p>
          ) : (
            trending.map(prod => (
              <div key={prod.id} className="trending-card">
                <img src={prod.images?.[0] || prod.image} alt={prod.title} />
                <h3>{prod.title.slice(0, 20)}</h3>
                <p>₹{Math.round(prod.price * 85)}</p>
                <Link to={`/products/${prod.id}`}>
                  <button className="view-btn">View</button>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
      </>
  );
};

export default Home;



