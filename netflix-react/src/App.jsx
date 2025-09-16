import React from "react";
import Home from "./pages/Home/Home";
import Footer from "./components/Footer/Footer";
import TitleCards from "./components/Titlecards/Titlecards";
import Navbar from "./components/Navbar/Navbar";

const App = () => {
  return (
    <div>
      {" "}
      <Home />
      <Footer />
      <Navbar />
      <TitleCards />
    </div>
  );
};
export default App;
