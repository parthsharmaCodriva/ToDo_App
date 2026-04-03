import React from 'react'
import styles from  './commonbutton.module.css'

const CommonButton = ({variant,disable,title,onClick}) => {
console.log(styles)

  return (

    <div>
        <button title={title} 
        onClick={onClick} 
        className={`${styles.base} ${styles[variant]} ${disable ? styles.disable : " "}`}>
            <span>{title}</span>
        </button>
    </div>
  )
}

export default CommonButton