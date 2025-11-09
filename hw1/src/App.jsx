import './App.css';
import Banner from './components/banner/Banner.jsx';
import Footer from './components/footer/Footer.jsx';
import Header from './components/header/Header.jsx';

export default function App() {
  return (
    <div className='container'>
        <Header />
        <Banner />
        <Footer />
    </div>
  )
}