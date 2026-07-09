import { useEffect, useRef, useState } from "react";

export interface Todo{
    completed: boolean,
    id: number,
    todo: string,
    userId: number,
}

function debounce< T extends (...args: any[]) => any >(fn: T, delay: number){
  let timer: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(()=>{
      fn(...args);
    }, delay)
  }

}

const Test = () => {

  const [data, setData] = useState<Todo[]>();
  const [userData, setUserData] = useState<Todo>();
  const [id, setId] = useState<string>("");
  const [isSearched, setIsSearched] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function getUserData(id: number | undefined): Promise<void>{
    try {
      setIsLoading(true)
      const response = await fetch(`https://dummyjson.com/todos/${id}`).then(res => res.json())
      console.log(`User Data ${response}`)
      setUserData(response)
    } catch (error) {
      setIsLoading(true)
      console.log(`Error occurred`)
    }
    finally{
      setIsLoading(false)
    }
  }

  const deboucedSearch = useRef(debounce(getUserData, 500))

  useEffect(()=>{
    async function getData(){
      try {
        
        setIsLoading(true)
        const parsed = await fetch('https://dummyjson.com/todos').then(res => res.json())    
        console.log(`Full Data:  ${parsed}`)
        setData(parsed.todos)

      } catch (error) {
        setIsLoading(true)
        console.log(`Error occurred`)
      }
      finally{
        setIsLoading(false)
      }
        
    }
    getData();
  }, [])

  {isLoading && 
        (
            <div className="text-center mt-10">
              Loading...
        </div>)
  }
  return (
    <div>
        <h1 className="flex flex-col items-center text-3xl">Information</h1>
        <span className="flex flex-row items-center justify-center m-2">
            <input type="number" 
            className="border-gray-800 border-2 mr-1 p-1 rounded-lg" 
            placeholder="Enter ID: "
            value={id}
            onChange={(e)=>{
              const value = e.target.value
              setId(value)
              setIsSearched(true)
              if(value === ""){
                setIsSearched(false)
                return;
              }
              
              const todoId = Number(value)
              if(todoId<0){
                alert("Enter Valid Id 2");
                return;
              }

              // getUserData(todoId);  // debounce should be called here
              deboucedSearch.current(todoId)
            }}
            required
            />
            
            {/* <button 
            onClick={() => handleSubmit()}
            className="cursor-pointer bg-gray-200 hover:bg-gray-300 border-2 border-gray-200 ml-1 p-1 rounded-lg">Search</button> */}
        </span>

        {isLoading ? 
        (
            <div className="text-center mt-10">
              Loading...
        </div>) :
        
        isSearched ? 
        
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
        </ul>
        }
    </div>
  )
}

export default Test