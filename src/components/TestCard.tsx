import type { Todo } from '@/types/Todo'

const TestCard = (userData: Todo) => {
  return (
    <div>
        <li key={userData.id} className="p-2">
            <h3 className="flex flex-col text-16 font-medium w-xl justify-left">{userData.id}. {userData.todo}: {userData.completed ? "Done" : "Pending"}</h3>            
        </li>
    </div>
  )
}

export default TestCard