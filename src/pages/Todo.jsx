import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Todo = () => {
  const { user } = useAuth();

  // ✅ local theme state inside component
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('todo_theme') || 'light';
  });

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('my_todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  // Save todos
  useEffect(() => {
    localStorage.setItem('my_todos', JSON.stringify(todos));
  }, [todos]);

  // Save theme + apply
  useEffect(() => {
    localStorage.setItem('todo_theme', theme);
  }, [theme]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // ✅ Dynamic colors
  const colors = {
    bg: theme === 'dark' ? '#111827' : '#ffffff',
    text: theme === 'dark' ? '#ffffff' : '#111827',
    card: theme === 'dark' ? '#1f2937' : '#f3f4f6',
    input: theme === 'dark' ? '#374151' : '#f9fafb',
    border: theme === 'dark' ? '#4b5563' : '#d1d5db',
  };

  const handleAdd = () => {
    if (!input.trim()) return alert('Please enter a task.');

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput('');
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '30px auto',
        padding: '20px',
        borderRadius: '12px',
        backgroundColor: colors.bg,
        color: colors.text,
        transition: '0.3s',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>📝 {user.name}'s Todo</h2>

        {/* ✅ Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          style={{
            padding: '8px 12px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            backgroundColor: theme === 'dark' ? '#facc15' : '#111827',
            color: theme === 'dark' ? '#000' : '#fff',
          }}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Write task..."
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
            backgroundColor: colors.input,
            color: colors.text,
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: '10px',
            backgroundColor: '#4f46e5',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
          }}
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        {['all', 'pending', 'completed'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: filter === type ? '#4f46e5' : '#e5e7eb',
              color: filter === type ? '#fff' : '#000',
              textTransform: 'capitalize',
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* List */}
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '15px' }}>
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px',
              marginBottom: '10px',
              borderRadius: '8px',
              backgroundColor: colors.card,
            }}
          >
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
              }}
            >
              {todo.text}
            </span>

            <div style={{ display: 'flex', gap: '5px' }}>
              <button
                onClick={() => handleToggle(todo.id)}
                style={{
                  backgroundColor: todo.completed ? '#facc15' : '#22c55e',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '5px 8px',
                }}
              >
                {todo.completed ? 'Undo' : 'Done'}
              </button>

              <button
                onClick={() => handleDelete(todo.id)}
                style={{
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '5px 8px',
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;