import { useEffect, useState } from "react";

interface Todo{
    completed: boolean,
    id: number,
    todo: string,
    userId: number,
}

const Test = () => {

  const [data, setData] = useState<Todo[]>();
  const [userData, setUserData] = useState<Todo>();
  const [id, setId] = useState<string>("");
  const [isSearched, setIsSearched] = useState<boolean>(false);


  const getUserData = async (id: number | undefined) => {
    const response = await fetch(`https://dummyjson.com/todos/${id}`).then(res => res.json())
    console.log(`User Data ${response}`)
    setUserData(response)
    }

    function handleSubmit(){
      setIsSearched(true)

      if(id === "" || Number(id) > 30){
        alert("Enter Valid Id");
        return;
      }
      
      const todoId = Number(id)
      if(todoId<0){
        alert("Enter Valid Id");
        return;
      }

      getUserData(todoId);
    }

  useEffect(()=>{
    async function getData(){
        const parsed = await fetch('https://dummyjson.com/todos').then(res => res.json())    
        console.log(`Full Data:  ${parsed}`)
        setData(parsed.todos)
    }
    getData();
  }, [])


  return (
    <div>
        <h1 className="flex flex-col items-center text-3xl">Information</h1>
        <span className="flex flex-row items-center justify-center m-2">
            <input type="number" 
            className="border-gray-800 border-2 mr-1 p-1 rounded-lg" 
            placeholder="Enter ID: "
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
            />
            
            <button 
            onClick={() => handleSubmit()}
            className="cursor-pointer bg-gray-200 hover:bg-gray-300 border-2 border-gray-200 ml-1 p-1 rounded-lg">Search</button>
        </span>
        {isSearched ? 
        
        <ul className="flex flex-col items-center text-sm">
            {userData && <li key={userData.id} className="p-2">
                    <h3 className="flex flex-col text-16 font-medium w-xl justify-left">{userData.id}. {userData.todo}: {userData.completed ? "Done" : "Pending"}</h3>            
            </li>}
        </ul>
        
        :<ul className="flex flex-col items-center text-sm">
            {data && data.map((item)=>{
                return <li key={item.id} className="p-2">
                            <h3 className="flex flex-col text-16 font-medium w-xl justify-left">{item.id}. {item.todo}: {item.completed ? "Done" : "Pending"}</h3>            
                        </li>
            })}
        </ul>}
    </div>
  )
}

export default Test