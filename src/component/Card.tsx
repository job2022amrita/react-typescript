import React from 'react'

type cardProps = {
    children: React.ReactNode;
}
function Card(props:cardProps) {
  return (
    <div className='card'>
          {props.children}
    </div>
  )
}

export default Card