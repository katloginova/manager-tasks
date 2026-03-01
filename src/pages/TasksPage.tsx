import TasksProvider from "../context/TasksProvider.tsx";
import Todo from "../components/Todo.tsx";

const TasksPage = () => {
    return (
        <TasksProvider>
            <Todo/>
        </TasksProvider>
    )
}

export default TasksPage;