"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSimulationResults } from "../../../store/simulationSlice";
import { simulateModelDecisions, calculateMetrics } from "../../../utils/biasLogic";
import GlassCard from "../../../components/ui/GlassCard";
import NeonButton from "../../../components/ui/NeonButton";
import Tooltip from "../../../components/ui/Tooltip";
import { Play, AlertOctagon, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";

export default function SimulatorPage() {
  const dispatch = useDispatch();
  const { data, isUploaded, sensitiveAttribute } = useSelector((state) => state.dataset);
  const { hasRun, metrics, decisions } = useSelector((state) => state.simulation);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleRunSimulation = () => {
    if (!isUploaded) {
      toast.error("Please upload a dataset first.");
      return;
    }
    
    setIsSimulating(true);
    
    // Fake loading delay for effect
    setTimeout(() => {
      const results = simulateModelDecisions(data);
      const computedMetrics = calculateMetrics(results, sensitiveAttribute);
      
      dispatch(setSimulationResults({
        decisions: results,
        metrics: computedMetrics,
      }));
      
      setIsSimulating(false);
      
      if (computedMetrics.disparateImpactRatio < 0.8) {
        toast.error(`Bias Detected! DIR is ${computedMetrics.disparateImpactRatio}.`, {
          icon: <AlertOctagon className="text-red-500" />,
          duration: 5000,
        });
      } else {
        toast.success("Simulation Complete. System appears fair.", {
          icon: <CheckCircle2 className="text-green-500" />
        });
      }
    }, 2000);
  };

  const getPieData = (group) => {
    if (!hasRun) return [];
    const groupData = decisions.filter(d => d[sensitiveAttribute] === group);
    const approved = groupData.filter(d => d.decision === 'Approved').length;
    const rejected = groupData.length - approved;
    return [
      { name: 'Approved', value: approved },
      { name: 'Rejected', value: rejected }
    ];
  };

  const COLORS = ['#0f0', '#f0f']; // Green for approved, Magenta for rejected

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-bold mb-2 neon-text-cyan">Decision Simulator</h1>
        <p className="text-gray-400">Run your historical data through our simulated AI model to detect outcomes.</p>
      </div>

      <GlassCard className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Simulate Model Pipeline</h2>
          <p className="text-gray-400 max-w-lg">
            This will apply a simulated credit approval algorithm to the loaded dataset and calculate the Disparate Impact Ratio based on the sensitive attribute ({sensitiveAttribute}).
          </p>
        </div>
        
        <NeonButton 
          onClick={handleRunSimulation} 
          disabled={!isUploaded || isSimulating}
          className="flex items-center gap-2"
        >
          {isSimulating ? (
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full"
            />
          ) : (
            <Play size={20} />
          )}
          {isSimulating ? "Running..." : "Run Simulation"}
        </NeonButton>
      </GlassCard>

      {hasRun && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid md:grid-cols-2 gap-8 mt-8"
        >
          {/* Group A Chart */}
          <GlassCard>
            <h3 className="text-xl font-semibold mb-6 flex items-center justify-center">
              Outcomes: {metrics.groupA || 'Group A'}
              <Tooltip text="Distribution of Approved vs Rejected outcomes for the privileged group." />
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getPieData(metrics.groupA)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {getPieData(metrics.groupA).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#0ff', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center mt-4 text-sm text-gray-400">
              Selection Rate: <span className="text-cyan-400 font-bold">{(metrics.selectionRateA * 100).toFixed(1)}%</span>
            </div>
          </GlassCard>

          {/* Group B Chart */}
          <GlassCard>
            <h3 className="text-xl font-semibold mb-6 flex items-center justify-center">
              Outcomes: {metrics.groupB || 'Group B'}
              <Tooltip text="Distribution of Approved vs Rejected outcomes for the unprivileged group." />
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getPieData(metrics.groupB)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {getPieData(metrics.groupB).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#111', borderColor: '#f0f', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center mt-4 text-sm text-gray-400">
              Selection Rate: <span className="text-fuchsia-400 font-bold">{(metrics.selectionRateB * 100).toFixed(1)}%</span>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </motion.div>
  );
}
