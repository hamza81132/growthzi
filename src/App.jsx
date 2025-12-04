import './App.css'
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import About from './pages/AboutPage/AboutPage';
import Services from './components/Services/Services';
import Journey from './pages/JourneyPage/Journey';
import Projects from './pages/Project/Project';


const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Header />
      <About />
      <Services />
      <Journey />
      <Projects />
      <Footer />
    </div>
  );
};

export default App;
