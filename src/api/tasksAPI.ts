const URL = 'http://localhost:3001/tasks';
const headers = {
    'Content-Type': 'application/json',
}

const tasksAPI = {
    getAll: () => fetch(URL).then(res => res.json()),
    getById: (id: string) =>
        fetch(`${URL}/${id}`)
            .then(res => res.json()),
    add: <T>(task: T) => fetch(URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(task),
    }).then(res => res.json()),
    delete: (id: string) =>
        fetch(`${URL}/${id}`, {method: 'DELETE'}),
    deleteAll: <T extends { id: string }>(tasks: T[]) =>
        Promise.all(
            tasks.map(({id}) => tasksAPI.delete(id))
        ),
    toggleComplete: (id: string, isDone: boolean) =>
        fetch(`${URL}/${id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({isDone}),
        }),
}

export default tasksAPI
