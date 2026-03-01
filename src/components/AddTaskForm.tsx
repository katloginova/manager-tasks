import Field from "./Field.tsx";
import Button from "./Button.tsx";
import {type BaseSyntheticEvent, type JSX, type SyntheticEvent, useContext, useState} from "react";
import {TasksContext} from "../context/TasksContext.ts";

const AddTaskForm = (): JSX.Element => {
    const {addTask, newTaskTitle, setNewTaskTitle, newTaskInputRef} = useContext(TasksContext);
    const [error, setError] = useState('')
    const clearNewTaskTitle = newTaskTitle.trim()
    const isNewTaskTitleEmpty = clearNewTaskTitle.length === 0
    const onSubmit = (e: SyntheticEvent) => {
        e.preventDefault();
        if (!isNewTaskTitleEmpty) {
            addTask(clearNewTaskTitle)
        }
    }

    const onInput = (e: BaseSyntheticEvent) => {
        const {value} = e.target;
        const clearValue = value.trim()
        const hasOnlySpaces = value.length > 0 && clearValue.length === 0
        setNewTaskTitle(value)
        setError(hasOnlySpaces ? 'The task can`t be empty' : '')

    }

    return (
        <form className="todo__form" onSubmit={onSubmit}>
            <Field
                className='todo__field'
                id='new-task'
                label='New task title'
                value={newTaskTitle}
                ref={newTaskInputRef}
                error={error}
                onInput={onInput}
            />
            <Button
                type='submit'
                isDisabled={isNewTaskTitleEmpty}
            >
                Add
            </Button>
        </form>
    )
}
export default AddTaskForm