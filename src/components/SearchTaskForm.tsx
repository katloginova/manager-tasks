import {type BaseSyntheticEvent, type JSX, type SyntheticEvent, useContext} from "react";
import Field from "./Field.tsx";
import {TasksContext} from "../context/TasksContext.ts";


const SearchTaskForm = (): JSX.Element => {
    const {searchQuery, setSearchQuery} = useContext(TasksContext);
    return (
        <form className="todo__form" onSubmit={(e: SyntheticEvent) => e.preventDefault()}>
            <Field
                className='todo__field'
                id='search-task'
                label='Search task'
                type='search'
                value={searchQuery}
                onInput={(e: BaseSyntheticEvent) => setSearchQuery(e.target.value)}
            />
        </form>
    )
}
export default SearchTaskForm;