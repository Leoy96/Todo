import React from 'react'
import { useState,useEffect } from 'react'
import { MdOutlineDelete } from "react-icons/md";
import TodoForm from './TodoForm'

const HomePage = () => {

    const [todo,setTodo]=useState(()=>{
        const saved = localStorage.getItem('todo')
        return saved ? JSON.parse(saved) : []
    },[])

    

    const AddTodo=(todoAdded)=>{
        setTodo(prev=>[...prev,todoAdded])
        
    }

    const handleDelete=(d)=>{
        const newTodo= todo.filter(t=>t.id !== d)
        setTodo(newTodo)
        }

    useEffect(()=>{
        localStorage.setItem('todo', JSON.stringify(todo))
        console.log("todo saved", todo)
    },[])

  return (
    <div className='min-h-screen w-full bg-linear-to-tl from-lime-900 to-gray-900 text-white px-8'>

       
        <div className='flex justify-center items-center min-h-screen'>

           <div className='w-full max-w-2xl'>
                  <h1 className='text-center pt-15 text-xl font-bold mb-7 sm:text-3xl'><span className='text-lime-300'>Lakers</span> Todo App</h1>

                  {/* TodoForm lies here */}
                  <TodoForm onTodo={AddTodo}/>

                  <div className='bg-gray-100 rounded-2xl  shadow-2xl shadow-black/50 min-w-50 min-h-20 text-lime-900 font-semibold px-9 py-6 text-lg'>

                       
                   
                            {
                                todo.length === 0 ? (
                                    <p>No todo available</p>
                                ) : (
                                    todo.map(t=>(
                            <ul key={t.id}>
                                <li>{t.name} - Time:{t.time} <button className='cursor-pointer text-xl ml-7' onClick={()=>handleDelete(t.id)}><MdOutlineDelete /></button>  <button onClick={()=>handleEdit(t.id) }>edit</button></li>
                               
                            </ul>
                        ))
                                )
                            }
                   
                  
                  </div>

            </div>

        </div>

    </div>
  )
}

export default HomePage