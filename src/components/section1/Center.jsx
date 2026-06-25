import React from 'react'
import Leftcontent from './Leftcontent';
import Rightcontent from './Rightcontent';

const Center = (props) => {
  return (
    <div className=' pb-16 pt-6  flex items-center justify-between  gap-10 h-[88vh]  px-18'>
      <Leftcontent/>
      <Rightcontent users={props.users}/>
    </div>
  )
}

export default Center
