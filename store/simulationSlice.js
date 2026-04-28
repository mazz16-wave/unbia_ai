import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  decisions: [],
  hasRun: false,
  metrics: {
    selectionRateA: 0,
    selectionRateB: 0,
    disparateImpactRatio: 1,
  },
};

const simulationSlice = createSlice({
  name: 'simulation',
  initialState,
  reducers: {
    setSimulationResults: (state, action) => {
      state.decisions = action.payload.decisions;
      state.metrics = action.payload.metrics;
      state.hasRun = true;
    },
    clearSimulation: (state) => {
      state.decisions = [];
      state.hasRun = false;
      state.metrics = {
        selectionRateA: 0,
        selectionRateB: 0,
        disparateImpactRatio: 1,
      };
    },
  },
});

export const { setSimulationResults, clearSimulation } = simulationSlice.actions;
export default simulationSlice.reducer;
