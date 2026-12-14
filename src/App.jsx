import { Routes, Route } from "react-router";
import TopBar from "./components/TopBar";
import Home from "./components/Home";
import Favourites from "./components/Favourites";

const App = () => {
  return (
    <>
      <TopBar />

      {/* pagine dell'app */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/preferiti" element={<Favourites />} />
      </Routes>
    </>
  );
};

export default App;