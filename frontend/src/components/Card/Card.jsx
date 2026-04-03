import React from 'react'
import styles from './card.module.css'

const Card = ({children}) => {
  return (
    <div className={`${styles.base}`}>
        {children}
    </div>
  )
}

export default Card