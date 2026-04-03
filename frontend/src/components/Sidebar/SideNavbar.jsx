import React from 'react'
import styles from './Sidenav.module.css'
import Input from '../Input/Input'

const SideNavbar = () => {
  const dimension = window.innerWidth
  console.log(dimension)  
  return (
     <>
     
         {
    dimension < 1024 ? (
             <nav className={styles.container}>
                   <ul style={{backgroundColor:'red',alignItems:'center'}}>
                    <li><button>Create Notes</button></li>
                    <li><button>View Notes</button></li>

                   </ul>
                   <div className="">
                  
                   </div>
            </nav>
    ) : (
             <nav className={styles.container}>
                   <ul style={{backgroundColor:'red',alignItems:'center'}}>
                    <li><button>Create Notes</button></li>
                    <li><button>View Notes</button></li>

                   </ul>
            </nav>
    )
  }
     </>
  )
}

export default SideNavbar