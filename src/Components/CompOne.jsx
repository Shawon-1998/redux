import React, { useState } from 'react'
import CompTwo from './CompTwo'

const CompOne = () => {
  const [num,setNum] =useState()
  return (
    <div>
      <CompTwo />
    </div>
  )
}

export default CompOne
