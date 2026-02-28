import React from 'react'
import Ex2 from './Ex2'

const Ex1 = (props) => {
  return (
    <div>
      <h1>I am Ex1 {props.user}</h1>
      <Ex2 name = "ayan"/>
    </div>
  )
}

export default Ex1