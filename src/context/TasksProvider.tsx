import {type ReactNode} from "react";
import {TasksContext} from "./TasksContext";
import useTasks from "../hooks/useTasks.ts";
import useIncompleteTaskScroll from "../hooks/useIncompleteTaskScroll.ts";


type TasksProviderType = { children: ReactNode }
const TasksProvider = (props: TasksProviderType) => {
    const {children} = props;
    const {
        tasks,
        deleteAllTasks,
        filteredTasks,
        deleteTask,
        toggleTaskComplete,
        addTask,
        newTaskTitle,
        setNewTaskTitle,
        newTaskInputRef,
        searchQuery,
        setSearchQuery,
    } = useTasks()
    const {firstIncompleteTaskRef, firstIncompleteTaskId} = useIncompleteTaskScroll(tasks)

    return (
        <TasksContext.Provider value={{
            tasks,
            deleteAllTasks,
            filteredTasks,
            deleteTask,
            toggleTaskComplete,
            addTask,
            newTaskTitle,
            setNewTaskTitle,
            newTaskInputRef,
            searchQuery,
            setSearchQuery,
            firstIncompleteTaskRef,
            firstIncompleteTaskId,
        }}>
            {children}
        </TasksContext.Provider>
    )
}
export default TasksProvider