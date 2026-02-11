import './App.css';
import Header from './components/HeaderComponent/Header';
import Navbar from './components/NavbarComponent/Navbar';
import Content from './components/ContentComponent/Content';
import Footer from './components/FooterComponent/Footer';
function App() {
  return (
    <>
      <div id="container" >
        <Header />
        <Navbar />
        <Content />
        <Footer />
      </div>
    </>
  );
}

export default App;