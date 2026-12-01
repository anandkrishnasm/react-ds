import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MoviesCatalog from "./pages/MoviesCatalog";
import Series from "./pages/Series";
import Trending from "./pages/Trending";
import MyList from "./pages/MyList";
import Search from "./pages/Search";

function App() {
  return (
    <div className="app-shell">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movies" element={<MoviesCatalog />} />
          <Route path="/series" element={<Series />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/mylist" element={<MyList />} />
          <Route path="/title" element={<Movies />} />
          <Route path="/title/:id" element={<Movies />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
