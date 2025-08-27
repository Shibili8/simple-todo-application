import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const [isEdited, setEdited] = useState(false)

  const {todoDetails, deleteTodo, saveTodo, editText} = props
  const {id, title} = todoDetails
  const [edit, setEdit] = useState(title)

  const onDeleteTodo = () => {
    deleteTodo(id)
  }

  const onEditBtn = () => {
    setEdited(true)
  }

  const onChangeEditText = event => {
    editText(event.target.value)
    setEdit(event.target.value)
  }

  const onSaveBtn = () => {
    setEdited(false)
    saveTodo(id)
  }

  return (
    <li className="todo-item" key={id}>
      {isEdited ? (
        <div className="item-container">
          <input
            type="text"
            className="edit-text"
            value={edit}
            onChange={onChangeEditText}
          />
          <button type="button" className="delete-btn save" onClick={onSaveBtn}>
            Save
          </button>
        </div>
      ) : (
        <div className="item-container">
          <p className="title">{title}</p>
          <button type="button" className="delete-btn edit" onClick={onEditBtn}>
            Edit
          </button>
        </div>
      )}
      <button type="button" className="delete-btn" onClick={onDeleteTodo}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
