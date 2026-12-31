import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import Bookmarks from './pages/Bookmarks';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
      </Routes>
    </HashRouter>
  );
}

export default App;