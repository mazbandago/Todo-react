import React from 'react'
import Navbar from '../Components/Navbar'
import TodoCard from '../Components/TodoCard'
import { useQuery } from '@tanstack/react-query'
import stubData from "../store"

function HomePage() {

  const{data:tasks, isLoading, isError} = useQuery({
    queryKey: ["Tasks"],
    queryFn: stubData,
  })

  if (isLoading) return <p className='flex items-center justify-center h-screen font-bold text-2xl bg-blue-600'>Content Loading....</p>
  if (isError) return <div className='flex items-center justify-center font-bold h-screen bg-amber-300 text-2xl '>Error loading tasks! try again later</div>;
  

  const displayTasks = tasks.map((task)=>(
    <TodoCard key={task.id} task={task}/>
  ))


  return (
    <>
        <Navbar/>
        <h1 className='font-bold text-2xl mt-20 text-center text-gray-900'>My TODO LIST</h1>
        {displayTasks}
    </>
  )
}

export default HomePage