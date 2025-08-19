import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

export default function EditTask({ tasks, setTasks }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const found = tasks.find(t => t.id === id);
  const [title, setTitle] = useState(found ? found.title : '');
  const [description, setDescription] = useState(found ? found.description : '');
  const [error, setError] = useState('');

  useEffect(()=>{
    if(!found) navigate('/');
  }, [found, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!title.trim()){ setError('Title is required'); return; }
    const updated = tasks.map(t => t.id === id ? { ...t, title, description } : t);
    setTasks(updated);
    navigate('/');
  };

  if(!found) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto p-6 card-bg rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-neon-pink mb-4">Edit Quest</h2>
      {error && <p className="text-red-400">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Quest title" className="w-full p-3 rounded bg-transparent border border-white/6 focus:outline-none focus:ring-2 focus:ring-neon-pink" />
        <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Quest description" className="w-full p-3 rounded bg-transparent border border-white/6 focus:outline-none focus:ring-2 focus:ring-neon-pink" rows={4} />
        <div className="flex gap-3">
          <button type="submit" className="neon-btn px-4 py-2 rounded-lg font-bold">Save</button>
          <button type="button" onClick={()=>navigate('/')} className="px-4 py-2 rounded-lg border border-white/6">Cancel</button>
        </div>
      </form>
    </motion.div>
  );
}
