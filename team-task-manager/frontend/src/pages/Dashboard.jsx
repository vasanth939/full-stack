import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Clock, AlertCircle, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await api.get('/tasks');
        setTasks(data);
      } catch (error) {
        console.error('Error fetching tasks', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'To Do').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    done: tasks.filter(t => t.status === 'Done').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length,
  };

  const myTasks = tasks.filter(t => t.assignee?.id === user.id);

  if (loading) return <div className="container flex justify-center items-center" style={{ minHeight: '50vh' }}>Loading...</div>;

  return (
    <div className="container animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1>Welcome back, {user.name.split(' ')[0]}!</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Here's what's happening with your projects today.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="glass-card flex items-center gap-4">
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '12px', color: '#818cf8' }}>
            <Calendar size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{stats.total}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Total Tasks</p>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4">
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '12px', color: '#34d399' }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{stats.done}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Completed</p>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4" style={stats.overdue > 0 ? { border: '1px solid rgba(239, 68, 68, 0.3)' } : {}}>
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '12px', color: '#fca5a5' }}>
            <AlertCircle size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{stats.overdue}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Overdue</p>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 className="mb-4">My Recent Tasks</h2>
        {myTasks.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>You don't have any tasks assigned to you right now.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {myTasks.slice(0, 5).map(task => (
              <div key={task.id} className="glass-card flex justify-between items-center" style={{ padding: '1rem' }}>
                <div className="flex items-center gap-4">
                  <div style={{ 
                    width: '12px', height: '12px', borderRadius: '50%',
                    background: task.status === 'Done' ? 'var(--success)' : task.status === 'In Progress' ? 'var(--primary-color)' : 'var(--warning)'
                  }}></div>
                  <div>
                    <h4 style={{ margin: 0 }}>{task.title}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>Project: {task.project?.name || 'Unassigned'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`badge badge-${task.status.replace(' ', '').toLowerCase()}`}>
                    {task.status}
                  </span>
                  {task.dueDate && (
                    <div className="flex items-center gap-1" style={{ color: new Date(task.dueDate) < new Date() && task.status !== 'Done' ? 'var(--danger)' : 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      <Clock size={14} />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
