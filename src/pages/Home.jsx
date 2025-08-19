import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Home({ tasks, setTasks }) {
  const deleteTask = (id) => {
    if (!confirm('Delete this quest?')) return;
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Quest Board</h1>
        <Link to="/create" className="px-4 py-2 rounded-lg neon-btn font-semibold">New Quest</Link>
      </div>

      <AnimatePresence>
        {tasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <motion.div key={task.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="card-bg p-5 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-neon-pink">{task.title}</h3>
                <p className="text-gray-200 my-3">{task.description}</p>
                <div className="flex justify-between items-center">
                  <Link to={`/edit/${task.id}`} className="text-sm text-white/90 hover:underline">Edit</Link>
                  <button onClick={() => deleteTask(task.id)} className="text-sm text-red-400 hover:text-red-600">Delete</button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-300">No quests yet — create your first mission.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
