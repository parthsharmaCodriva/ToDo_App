import React from 'react'
import styles from './topnavbar.module.css'
import Input from '../Input/Input'

const Topbar = (props) => {
  return (
    <header className={styles.container}>
         <button className={styles.btn} onClick={props?.open}>
          ☰
         </button>
         <div style={{flex:'1',marginLeft:'10px'}}>
          <h1 className={styles.heading}>Welcome to keep notes</h1>
         </div>

         <div className="">
            <Input label={'Search notes'} placeholder={'Search'}/>
         </div>
    </header>
  )
}

export default Topbar