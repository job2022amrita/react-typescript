import React from 'react'

type styleProps = {
    cssprops: React.CSSProperties
}
function Style(props:styleProps) {
  return (
    <div>
        <h1>How to pass Style as a props</h1>
        <h2 style={props.cssprops}>I'm a good developer</h2>
    </div>
  )
}

export default Style