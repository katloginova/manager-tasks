import type {TaskType} from "../context/TasksContext.ts";
import {useCallback, useMemo} from "react";

const useTasksLocalStorage = (): { savedTasks: TaskType[], saveTasks: (tasksProvider: TaskType[]) => void } => {
    const savedTasks = useMemo((): TaskType[] => {
        const tasks = localStorage.getItem('tasks')
        return tasks ? JSON.parse(tasks) : []
    }, []);
    const saveTasks = useCallback((tasks: TaskType[]) => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [])

    return {savedTasks, saveTasks}
}

export default useTasksLocalStorage