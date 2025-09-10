import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: null,
  showPrescriberSignUpModal: false,
  showPrescriberLoginModal: false,
  cost: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.value = action.payload;
    },
    showPrescriberSignUpModal: (state) => {
      state.showPrescriberSignUpModal = true;
    },
    hidePrescriberSignUpModal: (state) => {
      state.showPrescriberSignUpModal = false;
    },
    showPrescriberLoginModal: (state) => {
      state.showPrescriberLoginModal = true;
    },
    hidePrescriberLoginModal: (state) => {
      state.showPrescriberLoginModal = false;
    },
    setCalculateCost: (state, action) => {
      state.cost = action.payload;
    },
    resetUser: () => initialState,
  },
});

export const {
  setUser,
  resetUser,
  showPrescriberSignUpModal,
  setCalculateCost,
  hidePrescriberSignUpModal,
  showPrescriberLoginModal,
  hidePrescriberLoginModal,
} = userSlice.actions;

export default userSlice.reducer;
