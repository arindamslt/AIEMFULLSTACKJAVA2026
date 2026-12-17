//import logo from './logo.svg';
import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import Nav from './component/Nav';
import AddEvent from './component/AddEvent';
import DelEvent from './component/DelEvent'; 
import UpdEvent from './component/UpdEvent'; 
import EventReport from './component/EventReport';
import BookingDetails from './component/BookingDetails';
import SearchEvent from './component/SearchEvent'; 
import { Routes,Route } from 'react-router-dom';
import EventReport1 from './component/EventReport1';
import Home from './component/Home';
import Register from './component/Register';
import Login from './component/Login';
import NavClient from './component/NavClient';
function App() {
  return (
    <div className="App">
    <h2>EVENT MANAGEMENT APP</h2>
   
    <Routes>
        <Route path="/" element={<Home/>}/>
          <Route path="/register" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
           <Route path="/nav" element={<Nav/>}/>
       <Route path="/navclient" element={<NavClient/>}/>
      <Route path="/addevent" element={<AddEvent/>}/>
       <Route path="/ereport" element={<EventReport/>}/>
         <Route path="/ereport1" element={<EventReport1/>}/>
        <Route path="/delevent" element={<DelEvent/>}/>
         <Route path="/updevent" element={<UpdEvent/>}/>
          <Route path="/sevent" element={<SearchEvent/>}/>
           <Route path="/bdetails" element={<BookingDetails/>}/>
    </Routes>
    </div>
  );
}

export default App;
