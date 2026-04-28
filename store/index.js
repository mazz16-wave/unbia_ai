import { configureStore } from '@reduxjs/toolkit';
import datasetReducer from './datasetSlice';
import simulationReducer from './simulationSlice';

export const store = configureStore({
  reducer: {
    dataset: datasetReducer,
    simulation: simulationReducer,
  },
});
