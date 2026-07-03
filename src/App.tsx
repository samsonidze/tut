import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Developers from "./components/Developers";
import Jobs from "./components/Jobs";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero title="Become a React Dev" />
      <Developers />
      <Jobs />
      <Footer />
    </>
  );
}

export default App;
