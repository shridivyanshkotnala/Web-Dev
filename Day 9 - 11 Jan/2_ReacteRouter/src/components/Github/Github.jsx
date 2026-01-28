import React from 'react'
import { useLoaderData } from 'react-router-dom'
 
function Github() {

    const data = useLoaderData()

  return (
    <div>Github follower : {data.followers}</div>
  )
}

export default Github

//loader concept -
export const githubLoader = async() => {
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}