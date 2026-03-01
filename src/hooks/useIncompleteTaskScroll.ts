import {useRef} from "react";
import type {TaskType} from "../context/TasksContext.ts";

const useIncompleteTaskScroll = (tasks: TaskType[]) => {
    const firstIncompleteTaskRef = useRef<HTMLLIElement>(null)
    const firstIncompleteTaskId = tasks.find(task => !task.isDone)?.id

    return {
        firstIncompleteTaskId,
        firstIncompleteTaskRef
    }
}

export default useIncompleteTaskScroll;