import { useState } from "react";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Loader } from "./components/Loader";
import { MLCursor } from "./components/MLCursor";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
    {loading && <Loader onDone={() => setLoading(false)} />}
    <MLCursor />

    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
