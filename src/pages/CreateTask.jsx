import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function CreateTask({ tasks, setTasks }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Title is required'); return; }
    const newTask = { id: Date.now().toString(), title, description };
    setTasks([...tasks, newTask]);
    navigate('/');
  };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="max-w-md mx-auto p-6 card-bg rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-neon-pink mb-4">Create Quest</h2>
      {error && <p className="text-red-400">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Quest title" className="w-full p-3 rounded bg-transparent border border-white/6 focus:outline-none focus:ring-2 focus:ring-neon-pink" />
        <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Quest description" className="w-full p-3 rounded bg-transparent border border-white/6 focus:outline-none focus:ring-2 focus:ring-neon-pink" rows={4} />
        <div className="flex gap-3">
          <button type="submit" className="neon-btn px-4 py-2 rounded-lg font-bold">Create</button>
          <button type="button" onClick={()=>navigate('/')} className="px-4 py-2 rounded-lg border border-white/6">Cancel</button>
        </div>
      </form>
    </motion.div>
  );
}
