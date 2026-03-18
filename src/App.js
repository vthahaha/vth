import { BrowserRouter, Routes, Route } from "react-router-dom"
import PostPage from "./pages/PostPage"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PostPage />} />
        <Route path="/posts" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App