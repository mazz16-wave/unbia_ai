import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  columns: [],
  sensitiveAttribute: 'gender',
  isUploaded: false,
};

const datasetSlice = createSlice({
  name: 'dataset',
  initialState,
  reducers: {
    setDataset: (state, action) => {
      state.data = action.payload;
      if (action.payload.length > 0) {
        state.columns = Object.keys(action.payload[0]);
      }
      state.isUploaded = true;
    },
    setSensitiveAttribute: (state, action) => {
      state.sensitiveAttribute = action.payload;
    },
    clearDataset: (state) => {
      state.data = [];
      state.columns = [];
      state.isUploaded = false;
    },
  },
});

export const { setDataset, setSensitiveAttribute, clearDataset } = datasetSlice.actions;
export default datasetSlice.reducer;
