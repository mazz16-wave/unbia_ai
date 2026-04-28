"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDataset, clearDataset } from "../../../store/datasetSlice";
import { clearSimulation } from "../../../store/simulationSlice";
import { mockDataset } from "../../../data/mockDataset";
import GlassCard from "../../../components/ui/GlassCard";
import NeonButton from "../../../components/ui/NeonButton";
import { UploadCloud, Trash2, FileJson } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function DatasetPage() {
  const dispatch = useDispatch();
  const { data, columns, isUploaded } = useSelector((state) => state.dataset);
  const [isDragging, setIsDragging] = useState(false);

  const handleSimulateUpload = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Analyzing CSV/JSON dataset...',
        success: () => {
          dispatch(setDataset(mockDataset));
          return 'Dataset loaded successfully!';
        },
        error: 'Failed to load dataset.',
      }
    );
  };

  const handleClear = () => {
    dispatch(clearDataset());
    dispatch(clearSimulation());
    toast("Dataset cleared.", { icon: "🗑️" });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-bold mb-2 neon-text-cyan">Dataset Manager</h1>
        <p className="text-gray-400">Upload your historical data or use our mock dataset to test for bias.</p>
      </div>

      {!isUploaded ? (
        <GlassCard 
          className={`border-dashed border-2 flex flex-col items-center justify-center py-24 transition-all duration-300 ${
            isDragging ? 'border-cyan-400 bg-cyan-900/20' : 'border-gray-600'
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleSimulateUpload();
          }}
        >
          <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6">
            <UploadCloud size={40} className="text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold mb-2">Drag & Drop Dataset Here</h3>
          <p className="text-gray-500 mb-8">Supports CSV or JSON. (For this demo, click below to load mock data)</p>
          <NeonButton onClick={handleSimulateUpload}>
            Load Mock Dataset
          </NeonButton>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FileJson className="text-cyan-400" />
              <span className="text-xl font-semibold">Loaded Dataset ({data.length} records)</span>
            </div>
            <button 
              onClick={handleClear}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors px-4 py-2 rounded-md hover:bg-red-900/20"
            >
              <Trash2 size={18} /> Clear Data
            </button>
          </div>

          <GlassCard className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-cyan-500/30">
                  {columns.map((col) => (
                    <th key={col} className="p-4 text-cyan-400 uppercase text-xs tracking-wider font-semibold">
                      {col.replace('_', ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.slice(0, 10).map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    {columns.map((col) => (
                      <td key={`${i}-${col}`} className="p-4 text-sm text-gray-300">
                        {row[col]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length > 10 && (
              <div className="p-4 text-center text-sm text-gray-500 border-t border-cyan-500/30">
                Showing first 10 rows...
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </motion.div>
  );
}
