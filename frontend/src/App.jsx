import UploadFile from './assets/uploadFile';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import ShowFile from '../src/assets/showFile'

import './App.css'
import { useState } from 'react';

function App() {

  const [file,setFile]=useState(null);


  return (
<BrowserRouter>
<Routes>
  <Route path='/' element={<UploadFile setFile={setFile}/>} />
  <Route path='/show' element={<ShowFile file={file} />} />

</Routes>
</BrowserRouter>
  )
}

export default App
