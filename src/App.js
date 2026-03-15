
import './App.css';
import Chat from './Dashboard/chat';
import Dashboard from './Dashboard/dashboard';
import Employee from './Dashboard/employee';
import ImageUpload from './Dashboard/image';
import Layout from './Layout';
import Login from './Login/login';
import Register from './Register/register';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employee" element={<Employee />} /> */}
        <Route path="/" element={<Login />} />

        {/* Layout Wrapper */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee" element={<Employee />} />
           <Route path="/register" element={<Register />} />
            <Route path="/image" element={<ImageUpload />} />
            <Route path="/chat" element={<Chat />} />
        </Route>
      </Routes>
    </BrowserRouter>
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;
