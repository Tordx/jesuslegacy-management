import React from 'react'

type Props = {
  title: string;
}

const DashboardHeader = ({title}: Props) => {
  return (
    <div className='w-full'>
      <span className='text-2xl text-black font-bold capitalize'>manage {title}</span>
    </div>
  )
}

export default DashboardHeader;