import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    taskText: '',
    showError: false,
    editText: '',
  }

  onChangeEditText = editText => {
    console.log('reached', editText)
    this.setState({editText})
  }

  onChangeTasktext = event => {
    this.setState({taskText: event.target.value})
  }

  deleteTodo = id => {
    const {todosList} = this.state
    const updatedTodosList = todosList.filter(eachTodo => eachTodo.id !== id)

    this.setState({
      todosList: updatedTodosList,
    })
  }

  saveTodo = id => {
    const {editText, todosList} = this.state
    console.log(editText)
    const editedItem = todosList.filter(eachTodo => eachTodo.id === id)

    const index = todosList.indexOf(editedItem[0])

    const newItem = {
      id: editedItem[0].id,
      title: editText,
    }
    console.log(newItem)
    const newEditedList = todosList.splice(index, 1, newItem)
    this.setState({
      todosList,
      editText: '',
    })
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {taskText} = this.state
    if (taskText === '') {
      this.setState({showError: true})
    } else {
      const newTodo = {
        id: uuidv4(),
        title: taskText,
      }
      this.setState(prevState => ({
        todosList: [...prevState.todosList, newTodo],
        showError: false,
        taskText: '',
      }))
    }
  }

  render() {
    const {todosList, taskText, showError, editText} = this.state
    console.log(editText)

    return (
      <div className="app-container">
        <div className="simple-todos-container">
          <h1 className="heading">Simple Todos</h1>
          <form className="form-container" onSubmit={this.onSubmitForm}>
            <input
              type="text"
              className="input-field"
              onChange={this.onChangeTasktext}
              value={taskText}
              placeholder="Add new task"
            />
            <button className="add-btn" type="submit">
              Add
            </button>
          </form>
          {showError ? <p className="error-msg">Enter the task title</p> : null}

          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                saveTodo={this.saveTodo}
                editText={this.onChangeEditText}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
