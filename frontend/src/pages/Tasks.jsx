import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';


const emptyForm = { title: '', description: '', status: 'pending' };

const Tasks = () => {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async (pageNum = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/tasks`);
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(1);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/tasks/${editingId}`, form);
    } else {
      await api.post('/tasks', form);
    }

    resetForm();
    fetchTasks();
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({ title: task.title, description: task.description, status: task.status });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="page-container">
      <h2>{user.role === 'admin' ? 'All Tasks' : 'My Tasks'}</h2>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button type="submit">{editingId ? 'Update Task' : 'Add Task'}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="task-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              {user.role === 'admin' && <th>Owner</th>}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td colSpan={user.role === 'admin' ? 5 : 4}>No tasks found</td>
              </tr>
            )}

            {tasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>
                  <span className={`badge ${task.status}`}>{task.status}</span>
                </td>
                {user.role === 'admin' && <td>{task.user?.name}</td>}
                <td>
                  <button onClick={() => handleEdit(task)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(task._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

  
    </div>
  );
};

export default Tasks;
