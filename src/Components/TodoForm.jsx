import React from 'react'
import { useState } from 'react'

const TodoForm=( { onTodo } )=>{

    const [todoText, setTodoText]=useState('')

    const [todoTime, setTodoTime]=useState('')

    const handleTodoText=(event)=>{
        setTodoText(event.target.value)
    }

    const handleTimeChange=(event)=>{
        setTodoTime(event.target.value)
    }

    const handleSubmit=(event)=>{
        event.preventDefault()

        if(!todoText || !todoTime){
            alert('Please fill in both fields before adding a todo')
         }else{
             const newTodos={
            id:Date.now(),
            name:todoText,
            time:todoTime
        }

        onTodo(newTodos)
        setTodoText('')
        setTodoTime('')
         }

       
    }

    return(
        <div>
            
            <form onSubmit={handleSubmit} className='w-full my-3 sm:flex items-center justify-center gap-3 space-y-3 sm:space-y-0'>
                
                <div>
                    <label htmlFor="todo text">
                    <input type="text" placeholder='Enter todo' onChange={handleTodoText} value={todoText}  className='border-2 border-lime-300 h-9 rounded-2xl px-5 py-3 focus:outline-none focus:border-lime-600 w-full'/>
                    </label>
                </div>

                {/* todoTime starts from here */}
                <div className='sm:flex items-center '>
                    <label  htmlFor="todoTime">Time of Todo: 
                    
                    </label>
                    <label htmlFor="todoTime" className='relative cursor-pointer block'>
                        <input type="time" onChange={handleTimeChange} value={todoTime} className='border-2 border-lime-300 h-9 rounded-2xl px-5 py-3 focus:outline-none focus:border-lime-600 w-full text-white appearance-none' />

                    <span className="absolute left-auto top-1 right-5 sm:top-2 text-white pointer-events-none">
                    🕒
                    </span>
                    </label>
                </div>

                {/* button for submission */}
                <div>
                    <button className='bg-lime-600 px-4 py-2 rounded-2xl font-bold cursor-pointer hover:bg-lime-800 transition-colors duration-300 ease-in-out' type='submit'>Add Todo</button>
                </div>

            </form>
        
        </div>
    )
}

export default TodoForm