
import { useState } from "react"



const App = () => {
  

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])
  
  const submitHandler = (e)=>{
    e.preventDefault()
    
    const copyTask = [...task]
    copyTask.push({title,details})

    setTask(copyTask)
    console.log(copyTask)
    
    setTitle("")
    setDetails("")

    

  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

  }
  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form onSubmit={(e)=>{submitHandler(e)}} className="lg:w-1/2 flex flex-col items-start gap-5 p-10">
        <h1 className="text-4xl font-bold">Add Notes</h1>
      
         <input type="text" placeholder="Enter your task name" className="px-5 py-2 font-medium border-2 rounded w-full outline-none"
         value={title}
         onChange={(e)=>{
          setTitle(e.target.value)
         }}
         />
         
         <textarea  type="text" placeholder="Write details" className="px-5 py-2 border-2 font-medium rounded w-full outline-none" 
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}
         ></textarea>
         <button className="px-5 py-2 border-2 hover:bg-amber-200 rounded bg-white text-black w-full font-medium outline-none">Add Note</button>
       
      
      </form>
      <div className="lg:w-1/2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
      <div className="flex flex-wrap gap-5 mt-5 h-[90vh] overflow-auto ">  
       {task.map(function(elem,idx){
        return <div key={idx} className="h-52 w-40 flex flex-col justify-between items-start relative rounded-xl text-black py-6 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover wrap-break-word">
         <div>
          <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
          <p className="leading-tight font-medium text-gray-700 mt-4">{elem.details}</p>
         </div>
         <button onClick={()=>{
          deleteNote(idx)
         }} className='bg-red-600 hover:scale-95 py-1 w-full cursor-pointer text-xs rounded font-bold text-white'>Delete</button>
        </div>
       }) }
      </div>  
      </div>
    </div>
  )
}

export default App