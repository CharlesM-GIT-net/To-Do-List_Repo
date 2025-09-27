import React, { useState } from 'react';
import './TodoList.css';

const handleAddTodo = () => {
  if (headingInput.trim() !== ''){
    setTodos([...todos, {GroceryItems: headingInput, lists: []}]);
    setHeadingInput('');
  }


}


const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState ({});

  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>
        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"

          />
        </div>
      </div>

    </>
  );
};

export default TodoList;
