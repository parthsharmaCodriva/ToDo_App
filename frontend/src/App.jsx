import React, { useState } from 'react'
import Login from './pages/Login/Login'
import Topbar from './components/topbar/Topbar'
import SideNavbar from './components/Sidebar/SideNavbar'

const App = () => {
  const dimesnion = window.innerWidth
  const [isOpen,setIsOpen] = useState(false)

  return (


    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Topbar open={()=>setIsOpen(prev=>!prev)}/>

      <div style={{ display: 'flex', flex: 1 }}>
        {
          isOpen && <SideNavbar/>
        }

        <div style={{ flex: 1, backgroundColor: 'yellow' }}>
          Main Content
        </div>
      </div>
    </div>

  )
}

export default App