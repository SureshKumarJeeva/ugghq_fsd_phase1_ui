import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';
import RegisterForm from './Components/RegisterForm';
import LoginForm from './Components/LoginForm';
import Dashboard from './Pages/Dashboard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { APPContextProvider } from './Global/AppContextProvider';
import Posts from './Pages/Posts';
import AddPost from './Pages/AddPost';

function App() {

  return (
    <APPContextProvider>
      <div className="bg-gray-900 text-amber-50 h-screen">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<RegisterForm/>} />
              <Route path="/login" element={<LoginForm/>} />
              <Route path="/dashboard" element={<Dashboard/>} />
              <Route path="/posts" element={<Posts/>} />
              <Route path="/addpost" element={<AddPost/>} />
              <Route path="/logout" element={<LoginForm/>} />
            </Routes>
          </BrowserRouter>
      </div>
    </APPContextProvider>
  );
}

export default App
