import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2, Circle, Clock3, ListTodo, Plus, Search, Sparkles,
  Trash2, Pencil, X, CalendarDays, AlertCircle, RefreshCw
} from "lucide-react";
import { taskApi } from "./api";

const EMPTY_FORM = {
  title: "",
  description: "",
  status: "Pending",
  priority: "Medium",
  dueDate: ""
};

function formatDate(value) {
  if (!value) return "No due date";
  return new Date(value).toLocaleDateString(undefined, {
    month: "short", day: "numeric", year: "numeric"
  });
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const result = await taskApi.list({
        search,
        status: statusFilter,
        priority: priorityFilter
      });
      setTasks(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(loadTasks, 250);
    return () => clearTimeout(timer);
  }, [search, statusFilter, priorityFilter]);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length
  }), [tasks]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(task) {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    });
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await taskApi.update(editingId, form);
      } else {
        await taskApi.create(form);
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this task? This cannot be undone.")) return;
    try {
      await taskApi.remove(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(task, status) {
    try {
      await taskApi.update(task._id, { status });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Smart Task Manager home">
          <span className="brand-mark"><ListTodo size={21} /></span>
          <span>task<span className="brand-accent">wise</span></span>
        </a>
        <div className="topbar-right"><span className="online-dot" /> Workspace</div>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow"><Sparkles size={14} /> YOUR PERSONAL WORKSPACE</div>
          <h1>Make today <span>count.</span></h1>
          <p>Plan clearly, focus on what matters, and keep moving forward.</p>
        </div>
        <button className="primary-button" onClick={openCreate}><Plus size={18} /> New task</button>
      </section>

      {error && (
        <div className="alert" role="alert">
          <AlertCircle size={18} /><span>{error}</span>
          <button className="icon-button" onClick={() => setError("")} aria-label="Dismiss error"><X size={17} /></button>
        </div>
      )}

      <section className="stats-grid" aria-label="Task summary">
        <StatCard icon={<ListTodo />} label="Total tasks" value={stats.total} tone="violet" />
        <StatCard icon={<Clock3 />} label="Pending" value={stats.pending} tone="amber" />
        <StatCard icon={<RefreshCw />} label="In progress" value={stats.progress} tone="blue" />
        <StatCard icon={<CheckCircle2 />} label="Completed" value={stats.completed} tone="green" />
      </section>

      <section className="tasks-section">
        <div className="section-heading">
          <div><h2>Your tasks</h2><p>A little progress each day adds up.</p></div>
          <span className="task-count">{tasks.length} shown</span>
        </div>

        <div className="toolbar">
          <label className="search-box">
            <Search size={17} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." />
          </label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
            <option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} aria-label="Filter by priority">
            <option>All</option><option>Low</option><option>Medium</option><option>High</option>
          </select>
        </div>

        {loading ? (
          <div className="empty-state"><RefreshCw className="spin" /><p>Loading your tasks...</p></div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><ListTodo size={27} /></div>
            <h3>{search || statusFilter !== "All" || priorityFilter !== "All" ? "No matching tasks" : "Your task list is clear"}</h3>
            <p>{search || statusFilter !== "All" || priorityFilter !== "All" ? "Try changing your search or filters." : "Add your first task and turn your plans into progress."}</p>
            {!search && statusFilter === "All" && priorityFilter === "All" && <button className="primary-button" onClick={openCreate}><Plus size={17} /> Create a task</button>}
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <article className={`task-card ${task.status === "Completed" ? "is-complete" : ""}`} key={task._id}>
                <button className="complete-button" onClick={() => changeStatus(task, task.status === "Completed" ? "Pending" : "Completed")} aria-label={task.status === "Completed" ? "Mark pending" : "Mark completed"}>
                  {task.status === "Completed" ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                </button>
                <div className="task-main">
                  <h3>{task.title}</h3>
                  {task.description && <p className="task-description">{task.description}</p>}
                  <div className="task-meta">
                    <span className={`status-pill ${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span>
                    <span className={`priority-pill ${task.priority.toLowerCase()}`}>{task.priority} priority</span>
                    <span className="due-date"><CalendarDays size={13} /> {formatDate(task.dueDate)}</span>
                  </div>
                </div>
                <div className="task-actions">
                  <button className="icon-button" onClick={() => openEdit(task)} aria-label="Edit task"><Pencil size={16} /></button>
                  <button className="icon-button delete-button" onClick={() => handleDelete(task._id)} aria-label="Delete task"><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>Built with React, Express, Node.js and MongoDB <span>·</span> Stay focused, one task at a time.</footer>

      {showForm && (
        <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
            <div className="modal-heading">
              <div><span className="eyebrow">{editingId ? "UPDATE YOUR PLAN" : "MAKE IT HAPPEN"}</span><h2 id="form-title">{editingId ? "Edit task" : "Create a task"}</h2></div>
              <button className="icon-button" onClick={() => setShowForm(false)} aria-label="Close"><X size={19} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <label className="field-label">Task title <span>*</span>
                <input autoFocus required minLength={2} maxLength={100} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="What needs to get done?" />
              </label>
              <label className="field-label">Description
                <textarea maxLength={500} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Add a few details (optional)" />
              </label>
              <div className="form-row">
                <label className="field-label">Status
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option>Pending</option><option>In Progress</option><option>Completed</option>
                  </select>
                </label>
                <label className="field-label">Priority
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </label>
              </div>
              <label className="field-label">Due date
                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
              </label>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="primary-button" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "Create task"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

function StatCard({ icon, label, value, tone }) {
  return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><span className="stat-label">{label}</span><strong>{value}</strong></div></div>;
}

export default App;
