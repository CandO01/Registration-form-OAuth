import React from 'react'
import { BsStar } from "react-icons/bs";
import { BsStarFill } from "react-icons/bs";
import { StarContext } from './ContextApi';
import { useContext } from 'react';

function Star() {
  const { fill, changeFill } = useContext(StarContext)

  return (
    <div onClick={changeFill}
    >
     {fill ? <BsStar className='star' /> : <BsStarFill className='star filled' />}
    </div>
  )
}

export default Star