import {type JSX, useContext} from "react";
import AddTaskForm from "./AddTaskForm.tsx";
import SearchTaskForm from "./SearchTaskForm.tsx";
import TodoInfo from "./TodoInfo.tsx";
import TodoList from "./TodoList.tsx";
import Button from "./Button.tsx";
import {TasksContext} from "../context/TasksContext.ts";

const Todo = (): JSX.Element => {
    const {firstIncompleteTaskRef} = useContext(TasksContext)

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTaskForm/>
            <SearchTaskForm/>
            <TodoInfo/>
            <Button
                onClick={() =>
                    firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}
            >
                Show first incomplete task
            </Button>
            <TodoList/>
        </div>

    )
}
export default Todo