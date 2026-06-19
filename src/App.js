//Steps for context API
//C1.reate context
// 2.Provider along with data
//3. Wrap components with provider
//4.Consume context in components


import './App.css';
import Todo from "./Todo";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import DigitalClock from './DigitalClock';
import Profile from './Profile';
import Progress from './Progress';
import Star from './Star';
import Form from './Form';
function App() {

  return (
    <div>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path="/todo" element={<div className="todo"><Todo></Todo></div>}></Route>
          <Route path="/home" element={<Home></Home>}></Route>
          <Route path="/form" element={<Form></Form>}></Route>
          <Route path="/clock" element={<DigitalClock></DigitalClock>}></Route>
          <Route path="/progress" element={<Progress duration={5000}/>}></Route>
          <Route path="/star" element={<Star></Star>}></Route>
          <Route path="/profile" element={<Profile
            name="ABC"
            position="Software Engineer"
            image="https://randomuser.me/api/portraits/men/32.jpg"
            email="abc@gmail.com"
            phone="1 234 567 890"
          />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
