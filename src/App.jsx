import { Route, Routes } from "react-router-dom";

// import About from "./components/About";
// import Contact from "./components/home/contact/Contact";
// import Home from "./components/Home";
import UserList from "./components/hooks/UserList";
import Table from "./components/table/Table";

function App() {
  return (
    <>
      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> */}
      <UserList />
      <Table />
    </>
  );
}

export default App;
