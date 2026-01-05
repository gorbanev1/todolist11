import {type ChangeEvent, type CSSProperties, useEffect, useState} from 'react'
import Checkbox from '@mui/material/Checkbox'
import {CreateItemForm} from '@/common/components/CreateItemForm/CreateItemForm'
import {EditableSpan} from '@/common/components/EditableSpan/EditableSpan'
import axios from "axios";


export type Todolist = {
    id: string
    title: string
    addDate: string
    order: number

}


export type FieldError = {
    error: string
    message: string
}

type CreateTodolistResponse = {
    data: { item: Todolist }
    resuntCode: number
    messages: string[]
    fieldErrors: FieldError[]
}
type DeleteTodolistResponse = {
    data: { item: Todolist }
    resuntCode: number
    messages: string[]
    fieldErrors: FieldError[]
}


export const AppHttpRequests = () => {
    const [todolists, setTodolists] = useState<Todolist[]>([])
    const [tasks, setTasks] = useState<any>({})

    const token = 'b3b3babe-f2a3-4654-9d3f-7e3ced6428d1'
    const apiKey = '464ac2c7-82f6-4ee7-8568-8d31840b71ec'

    const fetchTodolists = () => {
        return axios.get<Todolist[]>('https://social-network.samuraijs.com/api/1.1/todo-lists', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then((response) => {
            console.log(response)
            return response
        })
    }
    useEffect(() => {
        // get todolists
        fetchTodolists().then(res => {
            setTodolists(res.data || [])
        })
    }, [])


    const createTodolist = (title: string) => {
        axios.post<CreateTodolistResponse>('https://social-network.samuraijs.com/api/1.1/todo-lists', {title}, {
            headers: {
                Authorization: `Bearer ${token}`,
                'API-KEY': apiKey
            }
        }).then(res => {
            const newTodolist = res.data.data.item
            setTodolists([newTodolist, ...todolists])
        })
    }


    const deleteTodolist = (id: string) => {
        axios.delete<DeleteTodolistResponse>(`https://social-network.samuraijs.com/api/1.1/todo-lists/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'API-KEY': apiKey
                }
            }
        )
            .then(res => {
                console.log(res.data)

                fetchTodolists().then(res => setTodolists(res.data))

                console.log(todolists)
            })
    }

    const changeTodolistTitle = (id: string, title: string) => {
        axios.put(
            `https://social-network.samuraijs.com/api/1.1/todo-lists/${id}`,
            {title},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'API-KEY': apiKey
                }
            }
        ).then(res => {
            console.log(res.data)
            return fetchTodolists()
        }).then(res => setTodolists(res.data)).catch(err => console.log(err))
    }

    const createTask = (todolistId: string, title: string) => {
    }

    const deleteTask = (todolistId: string, taskId: string) => {
    }

    const changeTaskStatus = (e: ChangeEvent<HTMLInputElement>, task: any) => {
    }

    const changeTaskTitle = (task: any, title: string) => {
    }

    return (
        <div style={{margin: '20px'}}>
            <CreateItemForm onCreateItem={createTodolist}/>
            {todolists.map((todolist: Todolist) => (
                <div key={todolist.id} style={container}>
                    <div>
                        <EditableSpan value={todolist.title}
                                      onChange={title => changeTodolistTitle(todolist.id, title)}/>
                        <button onClick={() => deleteTodolist(todolist.id)}>x</button>
                    </div>
                    <CreateItemForm onCreateItem={title => createTask(todolist.id, title)}/>
                    {tasks[todolist.id]?.map((task: any) => (
                        <div key={task.id}>
                            <Checkbox checked={task.isDone}
                                      onChange={e => changeTaskStatus(e, task)}/>
                            <EditableSpan value={task.title}
                                          onChange={title => changeTaskTitle(task, title)}/>
                            <button onClick={() => deleteTask(todolist.id, task.id)}>x</button>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}

const container: CSSProperties = {
    border: '1px solid black',
    margin: '20px 0',
    padding: '10px',
    width: '300px',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'column',
}
