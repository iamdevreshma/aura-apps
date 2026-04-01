import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createTask, getTasks, deleteTask, updateTask } from '../features/task/taskSlice';

/* ── Priority & tag config ── */
const PRI_COLOR  = { high: '#ec4899', med: '#fbbf24', low: '#34d399' };
const TAG_STYLE  = {
  work:     { bg: 'rgba(168,85,247,0.12)',  color: '#a855f7' },
  dev:      { bg: 'rgba(52,211,153,0.12)',  color: '#34d399' },
  design:   { bg: 'rgba(236,72,153,0.12)',  color: '#ec4899' },
  personal: { bg: 'rgba(34,211,238,0.12)',  color: '#22d3ee' },
  idea:     { bg: 'rgba(251,191,36,0.12)',  color: '#fbbf24' },
};
const TAGS = ['work', 'dev', 'design', 'personal', 'idea'];

/* ── Background ── */
const Bg = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: '#06040f' }}>
    <div className="animate-orb absolute w-96 h-96 rounded-full top-[-100px] left-[-80px] opacity-25"
      style={{ background: '#a855f7', filter: 'blur(90px)' }} />
    <div className="animate-orb absolute w-80 h-80 rounded-full bottom-[-60px] right-[-60px] opacity-20"
      style={{ background: '#22d3ee', filter: 'blur(80px)', animationDelay: '-7s' }} />
  </div>
);

export default function Dashboard() {

  const dispatch = useDispatch();
  const { tasks = [] } = useSelector(state => state.task);

  const [input, setInput] = useState('');
  const [selTag, setSelTag] = useState('work');
  const [selPri, setSelPri] = useState('med');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  // 🔥 Load tasks
  useEffect(() => {
    dispatch(getTasks());
  }, [dispatch]);

  const total = tasks.length;

  // 🔥 Add (FIXED)
  const handleAdd = () => {
    if (!input.trim()) return;

    dispatch(createTask({
      title: input 
    }));

    setInput('');
  };

  // 🔥 Delete
  const deleteTaskHandler = (id) => {
    dispatch(deleteTask(id));
  };

  // 🔥 Edit start
  const startEdit = (task) => {
    setEditId(task._id);
    setEditText(task.title); 
  };

  // 🔥 Save edit
  const saveEdit = (task) => {
    dispatch(updateTask({
      id: task._id,
      taskData: {
        title: editText 
      }
    }));
    setEditId(null);
  };

  const cancelEdit = () => setEditId(null);

  return (
    <>
      <Bg />
      <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-up">

        {/* Greeting */}
        <div className="mb-7">
          <h1 className="font-['Syne'] text-3xl font-extrabold tracking-tight mb-1">
            Hey, <span style={{
              background: 'linear-gradient(135deg,#a855f7,#ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>{"Welcome to Our Website"}</span> ✨
          </h1>
          <p className="text-sm text-white/40">{total} tasks added — keep going!</p>
        </div>

        {/* Add Task */}
        <div className="rounded-2xl p-5 border border-white/[0.07] mb-6"
          style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)' }}>

          <input value={input} onChange={e => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 rounded-xl text-sm text-white/90 mb-2" />

          <div className="flex gap-2 mb-2">
            <select className="flex-1 px-2 py-2 rounded-xl text-sm text-gray-400 cursor-pointer bg-white/10"
              value={selTag} onChange={e => setSelTag(e.target.value)}>
              {TAGS.map(tag => <option key={tag}>{tag}</option>)}
            </select>

            <select className="flex-1 px-2 py-2 rounded-xl cursor-pointer text-sm text-gray-400 bg-white/10"
              value={selPri} onChange={e => setSelPri(e.target.value)}>
              <option value="high">High</option>
              <option value="med">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <button type='button' onClick={handleAdd}
            className="w-full cursor-pointer py-3 rounded-xl text-white font-bold text-sm"
            style={{ background: 'linear-gradient(135deg,#a855f7,#ec4899)' }}>
            + Add Task
          </button>
        </div>

        {/* Tasks */}
        {tasks.map(task => (
          <div key={task._id} className="flex items-center gap-3 mb-2 p-3 rounded-xl border border-white/10"
            style={{ background: 'rgba(255,255,255,0.02)' }}>

            {editId === task._id ? (
              <>
                <input value={editText} onChange={e => setEditText(e.target.value)}
                  className="flex-1 px-2 py-1 rounded-xl text-white/90 bg-white/10 text-sm" />
                <button onClick={() => saveEdit(task)} className="text-green-400 font-bold">Save</button>
                <button onClick={cancelEdit} className="text-red-400 font-bold">Cancel</button>
              </>
            ) : (
              <>
                <p className="flex-1 text-white/90">
                  {task.title} 

                  
                  {task.tag && (
                    <span className="text-xs px-1 ml-2 rounded"
                      style={{
                        background: TAG_STYLE[task.tag]?.bg,
                        color: TAG_STYLE[task.tag]?.color
                      }}>
                      {task.tag}
                    </span>
                  )}
                </p>

                {task.priority && (
                  <span className="px-2 py-0.5 rounded text-xs"
                    style={{
                      background: PRI_COLOR[task.priority]+'33',
                      color: PRI_COLOR[task.priority]
                    }}>
                    {task.priority}
                  </span>
                )}

                <button onClick={() => startEdit(task)} className="text-yellow-400 cursor-pointer font-bold">Edit</button>
                <button onClick={() => deleteTaskHandler(task._id)} className="text-red-400 cursor-pointer font-bold">Delete</button>
              </>
            )}
          </div>
        ))}

      </div>
    </>
  );
}