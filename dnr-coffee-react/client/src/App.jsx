import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Menu from './components/Menu.jsx';
import Reviews from './components/Reviews.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// Static shop details — mirrors the cafeInfo object in server.js.
// (Kept in sync with GET /api/info; edit both places if the shop's details change.)
const CAFE_INFO = {
  name: 'D N R SIRI MANE COFFEE',
  address: '681/4, 10th Main Road, 3rd Block, Rajajinagar, Bangalore',
  phone: '+91 98862 28876',
  hours: '7:00 AM – 11:00 PM (All Days)',
  rating: 4.9,
  tagline: 'Your Neighborhood Premium Coffee Destination'
};

const SPECIALTIES = [
  'Wide variety of authentic beverages',
  'Freshly prepared with quality ingredients',
  'Cozy ambiance with friendly service',
  'Budget-friendly prices'
];

export default function App() {
  const [menu, setMenu] = useState({});
  const [menuStatus, setMenuStatus] = useState('loading');

  const [reviews, setReviews] = useState([]);
  const [reviewsStatus, setReviewsStatus] = useState('loading');

  useEffect(() => {
    fetch('/api/menu')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((data) => {
        setMenu(data);
        setMenuStatus('success');
      })
      .catch(() => setMenuStatus('error'));

    fetch('/api/reviews')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((data) => {
        setReviews(data);
        setReviewsStatus('success');
      })
      .catch(() => setReviewsStatus('error'));
  }, []);

  return (
    <>
      <Navbar phone={CAFE_INFO.phone} />
      <Hero name={CAFE_INFO.name} tagline={CAFE_INFO.tagline} rating={CAFE_INFO.rating} />
      <About specialties={SPECIALTIES} />
      <Menu menu={menu} status={menuStatus} />
      <Reviews reviews={reviews} status={reviewsStatus} />
      <Contact info={CAFE_INFO} />
      <Footer info={CAFE_INFO} />
    </>
  );
}
