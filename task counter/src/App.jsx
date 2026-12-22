import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home";
import About from "./About"
import Navbar from "./Nav";
import UseNavigateHook from "./UseNavigateHook";
import UseParamsHook from "./UseParamsHooks";

function App() {
  return (
    <>
      {/* <Counter/> */}
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Navbar />} /> */}
          {/* <Route path="/home" element={<Home/>}/>
          <Route path="/about" element={<About/>}/> */}
          <Route path="/usenavigatehook" element={<UseNavigateHook />}></Route>
          <Route path="/dynamic/:id" element={<UseParamsHook />}></Route>
          <Route path="/nav" element={<Navbar />}>
            <Route path="home" element={<Home />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}


export default App 