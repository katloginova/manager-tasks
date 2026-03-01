import {useEffect, useState} from "react";
import tasksAPI from "../api/tasksAPI.ts";
import type {TaskType} from "../context/TasksContext.ts";
import type {RouteParams} from "../Router.tsx";

const TaskPage = (props: { params: RouteParams }) => {
    const {params} = props;
    const taskId = params.id
    const [task, setTask] = useState<TaskType | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect(() => {
        tasksAPI.getById(taskId).then((task) => {
            setTask(task)
            setHasError(false)
        })
            .catch(() => setHasError(true))
            .finally(() => setIsLoading(false))
    }, [])
    if (isLoading) {
        return <div>Loading...</div>
    }
    if (hasError) {
        return <div>Task not found!</div>
    }
    return (
        <div>
            <h1>Task about todo</h1>
            <p>{task?.isDone ? 'Task is completed' : 'Task isn`t completed'}</p>
        </div>
    )
}
export default TaskPage