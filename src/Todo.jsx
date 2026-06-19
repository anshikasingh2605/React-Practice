import { use, useState } from "react";

function Todo() {
    const [Todos, setTodos] = useState([])
    const [Task, setTask] = useState("")
    function handleSubmit() {
        setTodos([...Todos, Task])
        setTask("")
    }
    return (
        <div classname="todo">
            <h1>ToDo App</h1>
            <div classname="card card-body">
                <div className="p-2">
                    <h3> List of tasks.</h3>
                    <ul>
                        {
                            Todos.map((todo, index) => (
                                <li type="1" key={index}>{todo}</li>
                            ))
                        }

                    </ul>
                </div>
                <br></br>

                <input onChange={(e) => { setTask(e.target.value) }} type="text" placeholder="Input" value={Task} className="form"></input>
                <button onClick={handleSubmit} className="btn btn-success">  
                    <div class="button-outer">
                    <div class="button-inner">
                        <span>Add task</span>
                    </div>
                </div></button>
            </div>
        </div>
    )
}
export default Todo;