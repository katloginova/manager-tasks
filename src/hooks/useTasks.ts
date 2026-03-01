import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import type {TaskType} from "../context/TasksContext.ts";
import tasksAPI from "../api/tasksAPI.ts";

const useTasks = () => {
    const [tasks, setTasks] = useState<TaskType[]>([])
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const newTaskInputRef = useRef<HTMLInputElement>(null)

    const deleteAllTasks = useCallback((): void => {
        const isConfirmedDeleteTasks = confirm(`Are you sure you want to delete all tasks?`);
        if (isConfirmedDeleteTasks) {
            tasksAPI.deleteAll(tasks).then(() => setTasks([]))
        }
    }, [tasks])

    const deleteTask = useCallback((taskId: string): void => {
        tasksAPI.delete(taskId).then(() => {
            setTasks(
                tasks.filter((task) => task.id !== taskId)
            );
        })
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId: string, isDone: boolean): void => {

        tasksAPI.toggleComplete(taskId, isDone)
            .then(() => {
                setTasks(
                    tasks.map(task => task.id === taskId ? {...task, isDone} : task)
                )
            })
    }, [tasks])

    const addTask = useCallback((title: string): void => {
        const newTask = {title, isDone: false}
        tasksAPI.add(newTask).then(addedTask => {
            setTasks((prevTasks => [...prevTasks, addedTask]));
            setNewTaskTitle('')
            setSearchQuery('')
            newTaskInputRef.current?.focus();
        })
    }, [])


    useEffect(() => {
        newTaskInputRef.current?.focus();
        tasksAPI.getAll().then(setTasks)
    }, [])


    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.toLowerCase().trim()

        return clearSearchQuery.length > 0
            ? tasks.filter(tasks => tasks.title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [tasks, searchQuery]);

    return {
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
    }
}

export default useTasks;