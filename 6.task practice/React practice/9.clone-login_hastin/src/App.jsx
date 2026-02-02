import { BrowserRouter,Routes,Route } from 'react-router-dom';
import AccessCodeModal from './components/Login_File/AccessCode';
import Login from './components/Login_File/Login'
import { ToastContainer } from 'react-toastify';
import Loader from './components/Loader_File/Loader';
import ContainerList from './components/Container_File/ContainerTable';


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/access" element={<AccessCodeModal/>}/>
        <Route path='/loader' element={<Loader/>} />
        <Route path='/vendor' element={<ContainerList/>} />



    </Routes>
           <ToastContainer position="top-right" autoClose={3000}  theme="colored"  hideProgressBar={false}/>

    </BrowserRouter>
  );
}

export default App;

