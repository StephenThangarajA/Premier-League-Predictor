import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Match from './assets/matchpredict.jpg';
import Champions from './assets/champions.webp';
import PremierLeague from './assets/PL.svg';
import LogoPurple from './assets/logo1.png';
import LogoPink from './assets/logo2.png';
import { useAuth } from './utils/AuthContext';
import './style/Home.css';

const Home = () => {
  const [navOpen, setNavOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleNavToggle = () => {
    setNavOpen(!navOpen);
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleMatchPrediction = () => {
    navigate("/match");
  };

  const handleChampionsPrediction = () => {
    navigate("/champions");
  };

  // Function to get user initials for avatar
  const getUserInitials = () => {
    if (!user || !user.username) return "U";
    return user.username.charAt(0).toUpperCase();
  };

  return (
    <div>
      {/* NavBar */}
      <nav>
        <div className="nav__header">
          <div className="logo nav__logo">
            <img src={LogoPurple} className="purple__logo" alt="Logo"></img>
            <a href="#">Predictor</a>
          </div>
          <div className="nav__menu__btn" id="menu-btn" onClick={handleNavToggle}>
            <span><i className={navOpen ? "ri-close-line" : "ri-menu-line"}></i></span>
          </div>
        </div>
        <div>
          <ul className={`nav__links ${navOpen ? "open" : ""}`} id="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About Us</a></li>
            {user ? (
              <div className="user-avatar-container">
                <div className="user-avatar" title={user.username}>
                  {getUserInitials()}
                </div>
                <div className="user-dropdown">
                  <div className="user-info">
                    <span className="username">{user.username}</span>
                    <span className="email">{user.email}</span>
                  </div>
                  <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
              </div>
            ) : (
              <button className="login-btn" onClick={handleLogin}>Login</button>
            )}
          </ul>
        </div>
      </nav>

      {/* Header */}
      <header className="section__container header__container" id="home">
        <div className="header__image">
          <img src={PremierLeague} alt="header" />
        </div>
        <div className="header__content">
          <h1>Forecast Match Results with
            <span> Predictor</span>
          </h1>
          <p className="section__description" style={{ fontSize: '1.25rem' }}>
            Unleash your passion for the Premier League! Join our Predictor to forecast match results, crown the champions, and dive into real-time and historical data insights. Compete, predict, and stay ahead in the ultimate football experience!
          </p>
        </div>
      </header>

      {/* Products */}
      <h2 className="section__title" id="products">Our Products</h2>
      <section className="section__container explore__container">
        <div className="explore__image">
          <img src={Match} alt="explore" />
        </div>
        <div className="explore__content">
          <h1 className="section__header">We Predict Match Results & Game Winners</h1>
          <p className="section__description">
            Seamlessly predict the match results and the game winners based on real time and historical data with just one click. Helps to make your bettings more easier and earn more rewards with our Premier League Predictor.
          </p>
          <div className="explore__btn">
            <button className="btn" onClick={handleMatchPrediction}>
              Predict Game<span><i className="ri-arrow-right-line"></i></span>
            </button>
          </div>
        </div>
      </section>
      <section className="section__container explore__container" id="products">
        <div className="explore__content">
          <h1 className="section__header">We Predict Champions & Crown the Season's Best</h1>
          <p className="section__description">
            Effortlessly predict season champions with real-time and historical data at your fingertips. Make informed decisions, enhance your strategies, and reap greater rewards with our Premier League Champion Predictor.
          </p>
          <div className="explore__btn">
            <button className="btn" onClick={handleChampionsPrediction}>
              Predict Champions<span><i className="ri-arrow-right-line"></i></span>
            </button>
          </div>
        </div>
        <div className="explore__image">
          <img src={Champions} alt="explore" />
        </div>
      </section>

      {/* About Us */}
      <h2 className="section__title" id="about">About Us</h2>
      <section className="section__container banner__container" id="about">
        <div className="banner__card">
          <span className="banner__icon"><i className="ri-bowl-fill"></i></span>
          <h4>Predict Match Score</h4>
          <p>
            Seamlessly predict the match results based on real time and historical data with just one click. Helps to make your bettings more easier and earn more rewards.
          </p>
        </div>
        <div className="banner__card">
          <span className="banner__icon"><i className="ri-truck-fill"></i></span>
          <h4>Predict Game Result</h4>
          <p>
            Customize your home team and away team to predict the game results. The game results are effective and accurate for bettings to earn rewards.
          </p>
        </div>
        <div className="banner__card">
          <span className="banner__icon"><i className="ri-star-smile-fill"></i></span>
          <h4>Predict Champions</h4>
          <p>
            Predict the crowning Champions of the Premier League based on the cummulative match results. Also predicts the points table of the entire season.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <h2 className="section__title">Plans & Pricing</h2>
      <section className="section__container pricing__container">
        <div className="pricingcard">
          <h1 className="pricingtype">Free</h1>
          <hr />
          <p className="pricingprice">$ 0</p>
          <ul className="pricinglists">
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Free upto 3 trials </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> E-mail newsletters & Live Match Updates </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Ad-Free Experience </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span> Player Analysis </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span> Champions Prediction </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span> Match Vision Analysis </span>
            </li>
          </ul>
          <a href="#" className="pricingaction">
            Get started
          </a>
        </div>
        <div className="pricingcard">
          <h1 className="pricingtype">Standard</h1>
          <hr />
          <p className="pricingprice">$ 25</p>
          <ul className="pricinglists">
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Free upto 10 trials </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> E-mail newsletters & Live Match Updates </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Ad-Free Experience </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Player Analysis </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span> Champions Prediction </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              <span> Match Vision Analysis </span>
            </li>
          </ul>
          <a href="#" className="pricingaction">
            Get started
          </a>
        </div>
        <div className="pricingcard">
          <h1 className="pricingtype">Pro</h1>
          <hr />
          <p className="pricingprice">$ 100</p>
          <ul className="pricinglists">
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Free for the entire season </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> E-mail newsletters & Live Match Updates </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Ad-Free Experience </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Player Analysis </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Champions Prediction </span>
            </li>
            <li className="pricinglist">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><g strokeWidth="0" id="SVGRepo_bgCarrier"></g><g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"></g><g id="SVGRepo_iconCarrier"> <path fill="#ffffff" d="M21.5821 5.54289C21.9726 5.93342 21.9726 6.56658 21.5821 6.95711L10.2526 18.2867C9.86452 18.6747 9.23627 18.6775 8.84475 18.293L2.29929 11.8644C1.90527 11.4774 1.89956 10.8443 2.28655 10.4503C2.67354 10.0562 3.30668 10.0505 3.70071 10.4375L9.53911 16.1717L20.1679 5.54289C20.5584 5.15237 21.1916 5.15237 21.5821 5.54289Z" clipRule="evenodd" fillRule="evenodd"></path> </g></svg>
              <span> Match Vision Analysis </span>
            </li>
          </ul>
          <a href="#" className="pricingaction">
            Get started
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="foot">
          <div className="section__container footer__container">
            <div className="footer__col">
              <div className="logo footer__logo">
                <img src={LogoPink} className="pink__logo"></img>
                <a href="#" style={{color:'#ff2882'}}>Predictor</a>
              </div>
              <p className="section__description">
                Improve your betting journey with Predictor, where every predictions are made based on real-time and historical data.
              </p>
              <div className="social">
                  <a href="#" className="footer__social"><i className='bx bxl-facebook'></i></a>
                  <a href="#" className="footer__social"><i className='bx bxl-instagram'></i></a>
                  <a href="#" className="footer__social"><i className='bx bxl-twitter'></i></a>
              </div>
            </div>
            <div className="footer__col">
              <h4>Product</h4>
              <ul className="footer__links">
                <li><a href="#">Score Predictor</a></li>
                <li><a href="#">Match Predictor</a></li>
                <li><a href="#">Champions Predictor</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Information</h4>
              <ul className="footer__links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Company</h4>
              <ul className="footer__links">
                <li><a href="#">Our Story</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bar">
          Copyright © 2025 Predictor. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;