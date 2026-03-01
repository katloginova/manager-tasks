import Router, {type RoutesType} from "./Router.tsx";
import TasksPage from "./pages/TasksPage.tsx";
import type {JSX} from "react";
import TaskPage from "./pages/TaskPage.tsx";


const App = (): JSX.Element => {
    const routes: RoutesType = {
        '/': TasksPage,
        '/tasks/:id': TaskPage,
        '*': () => <div>404 Page not found</div>,
    }
    return (
        <Router routes={routes}/>
    )
}

export default App
