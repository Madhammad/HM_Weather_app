import "./App.css";
// import useUserLocation from './hook/useUserLocation'

import SearchInput from "./components/SearchInput";
import { PrimeReactProvider } from "primereact/api";
import { Routes, Route } from "react-router-dom";

import "primereact/resources/themes/lara-light-cyan/theme.css";
import Home from "./pages/Home";
import SeacrhPage from "./pages/SeacrhPage";


function App() {
  return (
    <PrimeReactProvider>
      <SearchInput />


<Routes>
   <Route path="/" element={<Home />} />
   <Route path="/:city" element={<SeacrhPage />} />

      
</Routes>
    </PrimeReactProvider>
  );
}

export default App;
