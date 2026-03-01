import {createContext, type Dispatch, type RefObject, type SetStateAction} from "react";

export type TaskType = {
    id: string,
    title: string,
    isDone: boolean,
}
type TasksContextType = {
    tasks: TaskType[],
    deleteAllTasks: () => void,
    filteredTasks: TaskType[] | null,
    deleteTask: (id: string) => void,
    toggleTaskComplete: (id: string, isDone: boolean) => void,
    addTask: (title: string) => void,
    newTaskTitle: string,
    setNewTaskTitle: Dispatch<SetStateAction<string>>,
    newTaskInputRef: RefObject<HTMLInputElement | null>,
    searchQuery: string,
    setSearchQuery: Dispatch<SetStateAction<string>>,
    firstIncompleteTaskRef: RefObject<HTMLLIElement | null>,
    firstIncompleteTaskId?: string,
}
export const TasksContext = createContext<TasksContextType>({} as TasksContextType);
