import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Plus, CheckSquare, Clock, User as UserIcon, Filter } from 'lucide-react';

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');
  
  const [newTask, setNewTask] = useState({
    title: '', description: '', status: 'To Do', dueDate: '', projectId: '', assignedTo: ''
  });

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (error) { console.error(error); }
  };

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/projects');
      setProjects(data);
    } catch (error) { console.error(error); }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/auth/users');
      setUsers(data);
    } catch (error) { console.error(error); }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', newTask);
      setShowModal(false);
      setNewTask({ title: '', description: '', status: 'To Do', dueDate: '', projectId: '', assignedTo: '' });
      fetchTasks();
    } catch (error) { console.error(error); }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      fetchTasks();
    } catch (error) { console.error(error); }
  };

  const filteredTasks = filter === 'All' ? tasks : filter === 'My Tasks' ? tasks.filter(t => t.assignee?.id === user.id) : tasks.filter(t => t.status === filter);

  return (
    <div className="container animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1>Tasks</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track and manage team assignments.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="flex gap-4 mb-6" style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {['All', 'My Tasks', 'To Do', 'In Progress', 'Done'].map(f => (
          <button 
            key={f} 
            className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: '20px', padding: '0.4rem 1.2rem', fontSize: '0.9rem' }}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.length === 0 ? (
          <div className="glass-panel flex flex-col items-center justify-center" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <CheckSquare size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ color: 'var(--text-secondary)' }}>No tasks found</h3>
            <p style={{ color: 'var(--surface-border)' }}>Adjust filters or create a new task to get started.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="glass-card flex justify-between items-center" style={{ padding: '1.25rem' }}>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-3 mb-2">
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{task.title}</h3>
                  <span className={`badge badge-${task.status.replace(' ', '').toLowerCase()}`}>{task.status}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: '0 0 1rem 0' }}>{task.description}</p>
                <div className="flex items-center gap-6" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  <div className="flex items-center gap-2"><Briefcase size={14} /> {task.project?.name || 'No Project'}</div>
                  <div className="flex items-center gap-2"><UserIcon size={14} /> {task.assignee?.name || 'Unassigned'}</div>
                  {task.dueDate && <div className="flex items-center gap-2"><Clock size={14} /> {new Date(task.dueDate).toLocaleDateString()}</div>}
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <select 
                  className="form-control" 
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', width: '130px', background: 'rgba(255,255,255,0.05)' }}
                  value={task.status}
                  onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                >
                  <option value="To Do" style={{ color: 'black' }}>To Do</option>
                  <option value="In Progress" style={{ color: 'black' }}>In Progress</option>
                  <option value="Done" style={{ color: 'black' }}>Done</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div className="glass-panel animate-fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 className="mb-4">Create New Task</h2>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input type="text" className="form-control" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows="3" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Project</label>
                  <select className="form-control" style={{ appearance: 'none' }} value={newTask.projectId} onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}>
                    <option value="" style={{ color: 'black' }}>Select Project...</option>
                    {projects.map(p => <option key={p.id} value={p.id} style={{ color: 'black' }}>{p.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Assign To</label>
                  <select className="form-control" style={{ appearance: 'none' }} value={newTask.assignedTo} onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}>
                    <option value="" style={{ color: 'black' }}>Unassigned</option>
                    {users.map(u => <option key={u.id} value={u.id} style={{ color: 'black' }}>{u.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" style={{ appearance: 'none' }} value={newTask.status} onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}>
                    <option value="To Do" style={{ color: 'black' }}>To Do</option>
                    <option value="In Progress" style={{ color: 'black' }}>In Progress</option>
                    <option value="Done" style={{ color: 'black' }}>Done</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Due Date</label>
                  <input type="date" className="form-control" value={newTask.dueDate} onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })} />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
