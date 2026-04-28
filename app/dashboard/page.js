"use client";
import { useSelector } from "react-redux";
import GlassCard from "../../components/ui/GlassCard";
import Tooltip from "../../components/ui/Tooltip";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import Link from "next/link";
import NeonButton from "../../components/ui/NeonButton";
import { motion } from "framer-motion";

export default function DashboardOverview() {
  const { isUploaded, data } = useSelector((state) => state.dataset);
  const { hasRun, metrics } = useSelector((state) => state.simulation);

  if (!isUploaded) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-24 h-24 rounded-full bg-cyan-900/30 flex items-center justify-center mb-6 neon-box-cyan">
          <AlertTriangle className="text-cyan-400" size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-4">No Dataset Loaded</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Please upload a dataset to begin analyzing for bias and simulating AI decisions.
        </p>
        <Link href="/dashboard/dataset">
          <NeonButton>Go to Dataset</NeonButton>
        </Link>
      </div>
    );
  }

  const { disparateImpactRatio, selectionRateA, selectionRateB, groupA, groupB } = metrics;
  const isBiased = hasRun && disparateImpactRatio < 0.8;

  const chartData = hasRun ? [
    { name: groupA || 'Group A', 'Selection Rate': (selectionRateA * 100).toFixed(1) },
    { name: groupB || 'Group B', 'Selection Rate': (selectionRateB * 100).toFixed(1) },
  ] : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-bold mb-2 neon-text-cyan">Dashboard Overview</h1>
        <p className="text-gray-400">Monitor your AI fairness metrics and mitigate bias.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <GlassCard glowColor="cyan">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-200 flex items-center">
              Disparate Impact Ratio
              <Tooltip text="Ratio of selection rates between unprivileged and privileged groups. Goal is > 0.8 (The 80% Rule)." />
            </h3>
            <TrendingUp className="text-cyan-400" />
          </div>
          <div className="text-4xl font-bold neon-text-cyan">
            {hasRun ? disparateImpactRatio : '-.--'}
          </div>
          {hasRun && (
            <div className={`mt-2 text-sm ${isBiased ? 'text-red-400' : 'text-green-400'}`}>
              {isBiased ? 'Warning: Potential Bias Detected (< 0.8)' : 'Status: Fair'}
            </div>
          )}
        </GlassCard>

        <GlassCard glowColor="cyan">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-200">Total Records</h3>
          </div>
          <div className="text-4xl font-bold">{data.length}</div>
          <div className="mt-2 text-sm text-gray-400">Successfully loaded</div>
        </GlassCard>

        <GlassCard glowColor={hasRun ? (isBiased ? "magenta" : "cyan") : "none"}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-200">Simulation Status</h3>
            {hasRun ? <CheckCircle className="text-green-400" /> : <AlertTriangle className="text-gray-500" />}
          </div>
          <div className="text-2xl font-bold">
            {hasRun ? 'Completed' : 'Not Run'}
          </div>
          {!hasRun && (
            <Link href="/dashboard/simulator" className="mt-4 inline-block text-cyan-400 hover:underline text-sm">
              Run Simulator &rarr;
            </Link>
          )}
        </GlassCard>
      </div>

      {hasRun && (
        <div className="grid md:grid-cols-2 gap-8">
          <GlassCard className="h-[400px]">
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              Selection Rates by Group
              <Tooltip text="Percentage of applicants approved in each demographic group." />
            </h3>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#0ff' }}
                  itemStyle={{ color: '#0ff' }}
                />
                <Legend />
                <Bar dataKey="Selection Rate" fill="#0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard glowColor={isBiased ? "magenta" : "cyan"}>
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              Bias Mitigation Suggestions
              <Tooltip text="Actionable insights to improve fairness metrics." />
            </h3>
            {isBiased ? (
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-fuchsia-900 flex items-center justify-center shrink-0">1</div>
                  <p className="text-gray-300"><strong>Adjust Decision Thresholds:</strong> Consider lowering the credit score threshold slightly for the unprivileged group if historical data shows systemic scoring disadvantages.</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-fuchsia-900 flex items-center justify-center shrink-0">2</div>
                  <p className="text-gray-300"><strong>Rebalance Dataset:</strong> Your training data may underrepresent the minority group. Use synthetic data generation (e.g., SMOTE) or collect more samples.</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-fuchsia-900 flex items-center justify-center shrink-0">3</div>
                  <p className="text-gray-300"><strong>Feature Auditing:</strong> Ensure variables strongly correlated with sensitive attributes (like zip code or employment years) aren't disproportionately skewing results.</p>
                </li>
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center h-[70%] text-center">
                <CheckCircle className="text-green-400 mb-4" size={48} />
                <p className="text-gray-300">Your model's Disparate Impact Ratio is within acceptable limits (&gt;0.8). Continue monitoring for fairness drift.</p>
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </motion.div>
  );
}
