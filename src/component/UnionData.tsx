import React from 'react'

type fetchData = {
    status : "pending" | "error" | "success"
}

function UnionData({status} : fetchData) {
    if(status === "pending"){
        return <h3>Dtat is loading...</h3>
    }
    else if(status === "error"){
        return <h3>Data could not fetched</h3>
    }
  return (
    <div>
        <h3>Data fetched successfully</h3>
    </div>
  )
}

export default UnionData