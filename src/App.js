import logo from './logo.svg';
import './App.css';
import Login from './component/Login/Login';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Main from './component/main/Main';
function App() {
  return (
    < >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Main />} />
        </Routes>

      </BrowserRouter>

    </>
  );
}

export default App;
