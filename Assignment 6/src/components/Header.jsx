import React from 'react'
import styles from "./Header.module.css"
const Header = () => {
  return (
    <div className={styles.conatiner}>
      <a href="/">About</a>
      <a href="/">Home</a>
      <a href="/">Contact Us</a>
      <a href="/">Sign Up</a>
      <a href="/">Sign In</a>
    </div>
  )
}

export default Header
