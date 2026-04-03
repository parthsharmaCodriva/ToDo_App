import React from 'react'
import styles from './Input.module.css'

const Input = ({label,placeholder,type,variant,value,onChange}) => {
  return (
    <div>
      {label && <label className={styles.label}>{label} : </label>}
      <input placeholder={placeholder} className={`${styles.base} ${styles[variant]}`} type={type} onChange={onChange} value={value} />
    </div>
  )
}

export default Input