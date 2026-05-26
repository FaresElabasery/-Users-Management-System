import { createSlice } from '@reduxjs/toolkit';

interface UIState {
  successModalOpen: boolean;
  createdUserName: string;
}

const initialState: UIState = {
  successModalOpen: false,
  createdUserName: '',
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openSuccessModal: (state, action) => {
      state.successModalOpen = true;
      state.createdUserName = action.payload || '';
    },
    closeSuccessModal: (state) => {
      state.successModalOpen = false;
      state.createdUserName = '';
    },
  },
});

export const { openSuccessModal, closeSuccessModal } = uiSlice.actions;
export default uiSlice.reducer;
