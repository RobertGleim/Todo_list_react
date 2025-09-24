import { useState, useEffect } from "react"


const TodoList = () => {
    
    const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todoList');
        return savedTodos ? JSON.parse(savedTodos) : [];
        // Load todos from localStorage on component mount
    }); //  main list that holds the todo items

    const [newTodo, setNewTodo] = useState(''); // this let you set a new todo list item
    const [counter, setCounter] = useState(0); // this sets the counter starting value to 0
    
    useEffect(() => {
        localStorage.setItem('todoList', JSON.stringify(todos));
    }, [todos]);
    // Save todos to localStorage whenever todos changes

    const completedCount = todos.filter(todo => todo.completed).length; // this shows you the completed count based on the check marks
    const totalCount = todos.length; // this shows you the total count of todos
    const remainingCount = totalCount - completedCount; // this shows you the remaining count of todos

    const addTodo = () => {
        if (newTodo.trim()) {
            setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
            // this adds a new todo item to the list with a unique id, the text from the input field, and sets completed to false
            setNewTodo('');
            // this clears the input field after adding a new todo
            setCounter(counter + 1);
            // this increments the counter by 1
        }
    }; // this allows the user to add a new item to the list

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }; // this function set the list item to completed when the checkbox is clicked


    return (
        <>
            <form onSubmit={(event) => { 
                event.preventDefault(); {/* prevents the default form submission behavior */}
                addTodo(); {/* calls the addTodo function to add a new task */}
            }}
                style={{ textAlign: "center", marginBottom: "20px" }}>
                <input
                    type="text"
                    value={newTodo}  
                    //  ^ binds the input field value to the newTodo state                                               
                    onChange={(event) => setNewTodo(event.target.value)}
                    //  ^ updates the newTodo state when the input field value changes
                    placeholder="Enter a new task"
                    style={{ fontWeight: "bold", margin: "10px",
                        padding: "10px", maxWidth:'620px', width: "70%", borderRadius: "10px", border: "2px solid #000000ff", marginRight: "10px", }}
                /> {/* input field to enter a new task */}

                <br /> {/* line break for spacing */}

                <div className="button-container" style={{ display: "flex", justifyContent: "space-evenly", alignItems: "center", maxWidth: "800px", gap: "75px", flexWrap: "wrap", marginTop: "10px", margin: "10px auto 0 auto", backgroundImage: "none" }}>
                    <button 
                        type="button" 
                        onClick={() => setTodos([])} 
                        style={{ padding: "10px 20px", border: "2px solid black", borderRadius: "10px", backgroundColor: "darkslategrey", color: "#ffffffa6", cursor: "pointer", boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.2)", transition: "transform 0.2s ease" }}
                        onMouseEnter={(event) => event.target.style.transform = "scale(1.1)"}
                        onMouseLeave={(event) => event.target.style.transform = "scale(1)"}
                    >Clear all</button> {/* button to clear all tasks with styles and mouseover effects */}
                    
                    <button 
                        type="button" 
                        onClick={() => setTodos(todos.filter(todo => !todo.completed))} 
                        style={{ padding: "10px 20px", border: "2px solid black", borderRadius: "10px", backgroundColor: "darkslategrey", color: "#ffffffa6", cursor: "pointer", boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.2)", transition: "transform 0.2s ease" }}
                        onMouseEnter={(event) => event.target.style.transform = "scale(1.1)"}
                        onMouseLeave={(event) => event.target.style.transform = "scale(1)"}
                    >Clear Completed</button> {/* button to clear completed tasks with styles and mouseover effects */}
                    
                    <button 
                        type="submit" 
                        style={{ padding: "10px 20px", border: "2px solid black", borderRadius: "10px", backgroundColor: "darkslategrey", color: "#ffffffa6", cursor: "pointer", boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.2)", transition: "transform 0.2s ease" }}
                        onMouseEnter={(event) => event.target.style.transform = "scale(1.1)"}
                        onMouseLeave={(event) => event.target.style.transform = "scale(1)"}
                    >Add Task</button> {/* button to add a new task with styles and mouseover effects */}

                </div> {/* this container holds the buttons so you can format it properly */}

            </form>  {/* this is the main form that holds the input field and buttons */}
            


            <div className= "todo-container" style= {{padding: "20px", maxWidth: "600px", minHeight: "800px", margin: "10px auto", backgroundColor: "darkslategrey", borderRadius:"8px",boxShadow: "10px 10px 10px rgba(0, 0, 0, 0.1)", border: "1px solid #080404ff", justifyContent: "center", alignItems: "center", backgroundImage: "none"}}>

                <h1 style={{ textAlign: "center", borderBottom: "2px solid #000000ff", paddingBottom: "10px", marginBottom: "20px" }}>
                    <span style={{fontFamily: "Arial, sans-serif", fontWeight: "bold", textDecoration: "underline", backgroundImage: "none", color: "#030202ff" }}>
                        To-do List
                    </span>
                    <br />
                    <span style={{backgroundImage:'none', fontSize: "16px", fontWeight: "bold", color: "#030101ff"}}>
                        {totalCount > 0 ? `${completedCount}/${totalCount} completed • ${remainingCount} remaining` : "No tasks yet"}
                    </span> {/* this displays the completed and remaining task counts useing the const function called at the top of the page */} 
                </h1> {/* this holds the main title and the completed/remianigng counts */}

                {todos.map((todo) => (
                    <div key={todo.id} style={{ margin: "4px 0", padding: "4px", backgroundImage: "none", backgroundColor: "darkslategrey", borderRadius: "4px", border: "1px solid #000000ff", display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", boxShadow: "inset 0px 0px 10px rgba(0, 0, 0, 0.5)" }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}  
                            //  ^ binds the checkbox state to the todo's completed property
                            onChange={() => toggleTodo(todo.id)}  
                            //  ^ calls the toggleTodo function when the checkbox state changes
                            style={{ cursor: "pointer" }}
                        /> {/* checkbox to mark task as completed */}
                           
                        <span style={{ 
                            textDecoration: todo.completed ? "line-through" : "none", // if completed, line through the text
                            fontStyle: todo.completed ? "italic" : "normal", // if completed, italicize the text
                            color: todo.completed ? "#aaa" : "#000000ff", // if completed, change text color to light gray, else black
                            flex: 1, // makes the span take up the whole line 
                            backgroundImage: "none", 
                            
                        }}>
                            {todo.text}
                        </span> {/* span to display the task text and style */}

                         <button remove
                                onClick={() => setTodos(todos.filter(task => task.id !== todo.id))}
                                style={{ background: "none", border: "none", cursor: "pointer", padding: "0" }}
                            >🗑️Delete</button> {/* this deletes a single task if it is completed or not */}

                    </div> 
                    // this is the container that holds each todo list item with its checkbox and delete button *
                ))}
                {/* mapping through the todos array to display each task */}

            </div> {/* this is the main container that holds the todo list items */}

        </>
    )
}

export default TodoList;