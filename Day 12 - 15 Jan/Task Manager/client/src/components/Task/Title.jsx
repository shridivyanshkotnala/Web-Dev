import React from 'react'

const Title = ({ title, className}) => {
  return (
    <h2 className={`font-semibold text-2xl capitalize ${className}`}>
        {title}
        </h2>
  )
}

export default Title
