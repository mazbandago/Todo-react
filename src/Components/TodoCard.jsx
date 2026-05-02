import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import {deleteStub, patchStub} from "../store"
import { clsx } from 'clsx'
import DeleteIcon from './DeleteIcon'


function TodoCard({task}) {

    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: patchStub,
        onSucceonSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Tasks'] })
    },

    })

    const deleteMutation = useMutation({
        mutationFn: deleteStub,
        onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Tasks'] })
    },

    })

    const styles = clsx({
        'text-gray-900 font-medium text-xl':true,
        'line-through text-red-600 font-bold': task.completed,
    })
   
  return (
    <div className='flex items-center justify-between max-w-3xl mx-auto bg-Primary mt-5 mb-10 p-3 rounded shadow-lg/30'>
        <p className={styles}>{task.tittle}</p>
        <div className='flex items-center justify-center'>

        {task.completed? "" : <button onClick={()=>{mutation.mutate(task.id)}} className='border p-2 rounded bg-bandago font-bold cursor-pointer hover:bg-white'>{task.completed ? "Done" : "Mark Done"}</button>}
        {/* <button onClick={()=>{deleteMutation.mutate(task.id)}} className='border p-2 rounded bg-maz font-bold cursor-pointer hover:bg-white ml-2'>
            Delete
        </button> */}
        <DeleteIcon  onClick={()=>{deleteMutation.mutate(task.id)}} className="text-red-500 "/>

        </div>
    </div>
  )
}

export default TodoCard