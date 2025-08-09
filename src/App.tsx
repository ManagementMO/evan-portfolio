import './App.css'
import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Experiences from './sections/Experience';
import Project from './sections/Project';
import Contact from './sections/Contact';
// import Footer from './components/Footer';
import Background from './components/Background';
import AppGradientNoise from './components/AppGradientNoise';
import AppSkipToContent from './components/AppSkipToContent';

const App: React.FC = () => {

  return (
    <>
      <div>
        <Background/>
        <AppGradientNoise/>
        <AppSkipToContent/>
        <Navbar/>
        <main>
          <Home/>
          <About/>
          <Experiences/>
          <Project/>
          <Contact/>
        </main>
        {/* Footer removed as requested */}
      </div>
    </>
  );
};

export default App
