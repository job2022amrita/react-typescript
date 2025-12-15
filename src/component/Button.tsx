import React from 'react'

type childrenProps = {
    cildren: React.ReactNode
}
function Button(props:childrenProps) {
  return (
    <div>
        <button>{props.cildren}</button>
    </div>
  )
}

export default Button