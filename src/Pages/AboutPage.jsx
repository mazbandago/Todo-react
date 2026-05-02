import { useState } from 'react'
import Navbar from '../Components/Navbar'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {postStub} from "../store"
import { useNavigate } from 'react-router'


function AboutPage() {
  
  const[input, setInput] = useState('')

  const queryClient = useQueryClient()

  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: postStub,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Tasks'] })
      setInput("")
      navigate("/")
    },
  })

  function handleClick(){
    mutation.mutate({
      tittle: input,
      completed: false
    })
  }
  

  return (
    <>
        <Navbar/>
        <h1 className='mt-20 text-2xl font-bold text-gray-900 text-center mb-4'>Creat a Todo</h1>
        <div className='flex flex-col max-w-3xl mx-auto bg-Primary p-9 rounded shadow-lg/20'>
          <label className='font-bold '>
            Enter a todo:
            <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} className='border w-full p-3 rounded bg-white outline-0 mb-4'/>
          </label>

          <button 
          onClick={handleClick} 
          className='border p-2 bg-white rounded font-bold '
          > 
            {mutation.isLoading? "saving": "Add Task"}
          </button>
        </div>

    </> 
  )
}

export default AboutPage