import { BrowserRouter, Route, Routes } from "react-router";

import Home from "./Home.jsx";
import Article from "./Article.jsx";
import User from "./User.jsx";

function Body() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles/:id" element={<Article />} />
        <Route path="/users/:username" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Body;
