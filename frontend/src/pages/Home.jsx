import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiSearch, FiMapPin, FiStar, FiCheck, FiArrowRight, FiZap } from 'react-icons/fi';
import { MdElectricBolt, MdPlumbing, MdBuild, MdCleaningServices } from 'react-icons/md';
import { GiScissors } from 'react-icons/gi';

import {
  FaTools, FaPaintRoller, FaSnowflake, FaUsers,
  FaStopwatch,
  FaUserCog,
  FaShieldAlt,
  FaCheckCircle, FaSearch, FaStar, FaHandshake,
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaWrench
} from 'react-icons/fa';
import { TfiAlarmClock } from "react-icons/tfi";
import { FaArrowRightLong } from "react-icons/fa6";



import herobanner from '../assets/herobanner.png'
import check from '../assets/check.png'
import king from '../assets/king.png'
import providerimg from '../assets/providerimg.png'
import user from '../assets/user.webp'




const services = [
  { name: 'Electrician', icon: <MdElectricBolt size={32} />, color: 'text-blue-500', bg: 'bg-blue-50' },
  { name: 'Plumber', icon: <MdPlumbing size={32} />, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { name: 'Mechanic', icon: <MdBuild size={32} />, color: 'text-gray-600', bg: 'bg-gray-100' },
  { name: 'Cleaning', icon: <MdCleaningServices size={32} />, color: 'text-green-500', bg: 'bg-green-50' },
  { name: 'Salon', icon: <GiScissors size={32} />, color: 'text-pink-500', bg: 'bg-pink-50' },
  { name: 'Carpenter', icon: <FaTools size={32} />, color: 'text-amber-600', bg: 'bg-amber-50' },
  { name: 'Painter', icon: <FaPaintRoller size={32} />, color: 'text-purple-500', bg: 'bg-purple-50' },
  { name: 'AC Repair', icon: <FaSnowflake size={32} />, color: 'text-sky-500', bg: 'bg-sky-50' },
];
import {
  FiGrid,
  FiUserCheck,
  FiClock,
  FiCheckSquare,
} from "react-icons/fi";
import TestimonialsSection from '../components/TestimonialsSection';


export default function Home() {
  const navigate = useNavigate();
  const [serviceType, setServiceType] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (serviceType) params.set('service', serviceType);
    if (location) params.set('area', location);
    navigate(`/search?${params.toString()}`);
  };

  const [counts, setCounts] = useState({ users: 0, providers: 0, cities: 0, ratings: 0 });

  useEffect(() => {
    const target = { users: 12500, providers: 1850, cities: 24, ratings: 9800 };
    const duration = 2000;
    const stepTime = duration / 100;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setCounts({
        users: Math.min(target.users, Math.floor((step / 100) * target.users)),
        providers: Math.min(target.providers, Math.floor((step / 100) * target.providers)),
        cities: Math.min(target.cities, Math.floor((step / 100) * target.cities)),
        ratings: Math.min(target.ratings, Math.floor((step / 100) * target.ratings))
      });
      if (step >= 100) clearInterval(interval);
    }, stepTime);
  }, []);


  const badges = [
    {
      icon: <FiGrid />,
      text: "100+ Services",
    },
    {
      icon: <FiUserCheck />,
      text: "Expert Professionals",
    },
    {
      icon: <FiClock />,
      text: "Quick & Easy Booking",
    },
    {
      icon: <FiCheckSquare />,
      text: "Satisfaction Guaranteed",
    },
  ];



  return (
    <div className="home-section bg-gray-50">
      <div className="hero-container">
        <div className='hero-banner' style={{
          backgroundImage: `url(${herobanner})`,
          backgroundSize: 'cover',
          height: '700px',
          backgroundPosition: 'center'

        }}>
          <div className="hero-content">
            <div className='container'>
              <div className="badge-orange">
                <FiZap size={12} /> Jaipur's #1 Service Platform
              </div>

              <h1 className="hero-title">
                Bulao Expert,<br />
                <span>Chutki Mein!</span>
              </h1>
              <p className="hero-subtitle">
                Trusted Local electricians, plumbers, and mechanics
              </p>
              <p className="hero-subtitle">
                at your doorstep <span className="hero-highlight">within 30 mins.</span>
              </p>

              <div className="location-bar">
                <FiMapPin className="location-icon" />
                <span>Jaipur, Rajasthan</span>
              </div>

              {/* Search Box */}
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-group">
                  <FiSearch className="search-icon" />
                  <input
                    type="text"
                    placeholder="Electrician, Plumber..."
                    className="search-input"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                  />
                </div>
                <div className="location-input-group">
                  <FiMapPin className="search-icon" />
                  <input
                    type="text"
                    placeholder="e.g., Vaishali Nagar"
                    className="search-input"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <button type="submit" className="search-btn">
                  Find Now
                </button>
              </form>

              {/* Trust signals */}
              <div className="trust-signals">
                {['10,000+ Customers', '500+ Verified Pros', '4.8★ Avg Rating'].map((stat) => (
                  <div key={stat} className="trust-item">
                    <FiCheck className="trust-check" size={14} />
                    {stat}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Popular Services */}
      <section className='popular-services-section' >
        <div className='container'>
          <div className="popular-services-container ">
            <div className="section-header-row">
              <div>
                <h2 className="text-3xl md:text-3xl font-bold text-center  mb-2">
                  popular <span className="text-blue-600">Services</span>
                </h2>
                <p className="section-subhead">Find trusted experts for any home service</p>
              </div>

              <div className='view-all-container'>
                <Link to="/search" className="view-all">
                  View All <FiArrowRight />
                </Link>
              </div>
            </div>

            <div className="services-grid">
              {services.map((s) => (
                <button
                  key={s.name}
                  onClick={() => navigate(`/search?service=${s.name}`)}
                  className="service-card"
                >
                  <div className={`service-icon-box ${s.bg} ${s.color}`}>
                    {s.icon}
                  </div>
                  <span className="service-name">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="feature-wrapper-section">
        <div className='container'>
          <div className="feature-wrapper">
            {badges.map((item, index) => (
              <div key={index} className="feature-badge">
                <span className="feature-icon-2">{item.icon}</span>
                <span className="feature-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="how-work-section">
        <div className="how-work-container">
          <h2 className="how-work-heading">
            How <span>Worko</span> Works
          </h2>

          <div className="how-work-grid">

            <div className="how-work-card">
              <div className="how-work-icon-box">
                <FaSearch className="how-work-icon" />
              </div>

              <h3 className="how-work-title">
                1. Search
              </h3>

              <p className="how-work-text">
                Find professionals by service or area
              </p>
            </div>

            <div className="how-work-card">
              <div className="how-work-icon-box">
                <FaHandshake className="how-work-icon" />
              </div>

              <h3 className="how-work-title">
                2. Connect
              </h3>

              <p className="how-work-text">
                Request service, get quick response
              </p>
            </div>

            <div className="how-work-card">
              <div className="how-work-icon-box">
                <FaStar className="how-work-icon" />
              </div>

              <h3 className="how-work-title">
                3. Rate & Review
              </h3>

              <p className="how-work-text">
                Build trust with real feedback
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Stats Counter */}
      <section className='stats-counter-section'>
        <div className='container' >
          <div className="stats-counter">
            <div className="stats-container-left">
              <div className="stat-item">
                <FaUsers className="stat-icon yellow" />
                <h2>10K+</h2>
                <p>Happy Customers</p>
              </div>

              <div className="stat-item">
                <FaStar className="stat-icon yellow" />
                <h2>4.8</h2>
                <p>Average Rating</p>
              </div>

              <div className="stat-item">
                <TfiAlarmClock className="stat-icon blue" />
                <h2>30 Min</h2>
                <p>On-time Service</p>
              </div>

              <div className="stat-item">
                <FaUserCog className="stat-icon blue" />
                <h2>50+</h2>
                <p>Expert Professionals</p>
              </div>
            </div>

            <div className="stats-container-right">
              <div className="shield-icon-wrapper ">
                <div className='check-img'>
                  <img src={check} alt="" />
                </div>
              </div>
              <div className="shield-section">
                <h3>Your Safety, <br /> Our Priority</h3>
                <p>Background Verified Professionals</p>
              </div>
            </div>
          </div>


        </div>
      </section>

      <section className='primeum-provider-section'>
        <div className='container'>
          <div className='primeum-provider-main-container'>
            <div className='primeum-provider-left-container'>
              <div className='provider-content'>
                <div className='content-heading'>
                  <div className='king-icon'><img src={king} alt="king" /></div>
                  <span>Become a premium pro</span>
                </div>
                <h1>Get More Jobs.<br /> Grow Your Business</h1>
                <div>
                  <ul className='check-list'>
                    <li>Top ranking in search result</li>
                    <li>Premiun badge on profile</li>
                    <li>More visibility, more costumers</li>
                  </ul>
                  <div className='upgrande-now'>
                    <div>Upgrade Now </div>
                    <div><FaArrowRightLong /></div>
                  </div>
                </div>
              </div>
              <div className='provider-img'>
                <img src={providerimg} alt="" />
              </div>
            </div>
            <div className='primeum-provider-right-container'>
              <div className='provider-cart-container'>
                <div className='cart-heading'>
                  <div className='king-icon'><img src={king} alt="king" /></div>
                  <span>Top Reted Pro</span>
                </div>
                <div className='provider-cart'>
                  <div className='provider-dp-container' >
                    <div className='provider-dp'>
                      <img src={user} alt="" />
                    </div>
                    <span>Available </span>
                  </div>
                  <div className='provider-details-container'>
                    <h2>Rakesh Kumar</h2>
                    <div>Electrician</div>
                    <span>⭐ 4.8 (120)</span>
                    <p>Jaipur , 2.1kg way</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Footer */}
      <footer className="footer-section">
        <div className="footer-main-section">
          <div className='container'>

            <div className='footer-first'>
              <div className='footer-column-first'>
                <div className="footer-logo-container">
                  <FaWrench /> 
                  <span className="footer-logo-text">Worko</span>
                </div>
                <p className="">Connecting local service providers with customers across India.</p>
              </div>
              <div className='footer-column'>
                <h4 className="footer-column-heading">Quick Links</h4>
                <ul className="">
                  <li><Link to="/search" className="hover:text-white">Find Services</Link></li>
                  <li><Link to="/register" className="hover:text-white">Become a Provider</Link></li>
                  <li><Link to="/subscription" className="hover:text-white">Premium Plans</Link></li>
                </ul>
              </div>
              <div className='footer-column'>
                <h4 className="footer-column-heading">Support</h4>
                <ul className="">
                  <li><a href="#" className="hover:text-white">Help Center</a></li>
                  <li><a href="#" className="hover:text-white">Safety Tips</a></li>
                  <li><a href="#" className="hover:text-white">Contact Us</a></li>
                </ul>
              </div>
              <div className='footer-icons-column '>
                <h4 className="footer-column-heading">Follow Us</h4>
                <div className="footer-icons">
                  <a href="#" className="hover:text-white"><FaFacebook /></a>
                  <a href="#" className="hover:text-white"><FaTwitter /></a>
                  <a href="#" className="hover:text-white"><FaInstagram /></a>
                  <a href="#" className="hover:text-white"><FaLinkedin /></a>
                </div>
              </div>
            </div>
          </div>

          <div className='footer-second'>
            <div className="">
              © 2025 Worko. All rights reserved.
            </div>

          </div>
        </div>

      </footer>
    </div>
  );
}


