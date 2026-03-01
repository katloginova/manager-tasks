import {type JSX, useContext} from "react";
import TodoItem from "./TodoItem.tsx";
import {TasksContext} from "../context/TasksContext.ts";


const TodoList = (): JSX.Element => {
    const {filteredTasks, tasks} = useContext(TasksContext);
    const hasTasks = tasks.length > 0
    if (!hasTasks) {
        return <div className="todo__empty-message">Not any tasks</div>
    }
    if (filteredTasks && filteredTasks.length === 0) {
        return <div className="todo__empty-message">Not found task</div>
    }
    return (
        <ul className="todo__list">
            {(filteredTasks ?? tasks).map(task =>
                <TodoItem
                    className='todo__item'
                    key={task.id}
                    {...task}
                />
            )}
        </ul>
    )
}
export default TodoList;