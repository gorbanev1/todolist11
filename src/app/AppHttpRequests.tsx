import {type ChangeEvent, type CSSProperties, useEffect, useState} from 'react'
import Checkbox from '@mui/material/Checkbox'
import {CreateItemForm, EditableSpan} from '@/common/components'
import axios from "axios";
import {BaseResponse} from "@/common/types";
import {instance} from "@/common/instance/instance.ts";


export type Todolist = {
    id: string
    title: string
    addDate: string
    order: number

}




export const AppHttpRequests = () => {
    const [todolists, setTodolists] = useState<Todolist[]>([])
    const [tasks, setTasks] = useState<any>({})

    const token = 'b3b3babe-f2a3-4654-9d3f-7e3ced6428d1'
    const apiKey = '464ac2c7-82f6-4ee7-8568-8d31840b71ec'

    const fetchTodolists = () => {
        return instance.get<Todolist[]>('/todo-lists').then((response) => {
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
        instance.post<BaseResponse<{}>>('/todo-lists', {title}, ).then(res => {
            const newTodolist = res.data.data.item
            setTodolists([newTodolist, ...todolists])
        })
    }


    const deleteTodolist = (id: string) => {
        instance.delete<BaseResponse<{  }>>(`/todo-lists/${id}`,

        )
            .then(res => {
                console.log(res.data)

                fetchTodolists().then(res => setTodolists(res.data))

                console.log(todolists)
            })
    }

    const changeTodolistTitle = (id: string, title: string) => {
        instance.put<BaseResponse<{}>>(
            `/todo-lists/${id}`,
            {title},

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
