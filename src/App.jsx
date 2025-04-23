import React from 'react'
import Topbar from './Components/topbar/Topbar'
import Sidebar from './Components/sidebar/Sidebar'
import Home from './Pages/home/Home'


<pages></pages>

const App = () => {
  return (
    <div>     
      <Topbar />
      <div className='container'>
      <Sidebar />   
      <Home />
     
      </div>     
    </div>
  );
}

export default App;
