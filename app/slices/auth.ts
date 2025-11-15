import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosObj from "@/services/AxiosService";
import { LoginForm, RegisterForm } from "../utils/interfaces";
import { AxiosResponse } from "axios";
// import { showError, showMessage } from "./messageSlice";

export const userRegister = createAsyncThunk(
  "auth/userRegister",
  async (form: RegisterForm, {dispatch, rejectWithValue }) => {
    try {
      form['roleId'] = 2;
      const response: AxiosResponse = await axiosObj.post(`/api/auth/register`, form);
      // dispatch(showMessage(response.data));
      return response.data;
    } catch (error: any) {
      // dispatch(showError(error.message));
      return rejectWithValue(error.message);
    }
  }
);
const initialState = {
  error: "", loading: false, password_token_sent: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
    .addCase(userRegister.pending, (state, action) => { 
      state.loading = true;
    }).addCase(userRegister.fulfilled, (state, action) => {
      // state.loading = false; 
      // state.registered_user=action.payload.user;
    }).addCase(userRegister.rejected, (state, action) => {
      state.loading = false; 
    })

    // .addCase(updatePassword.pending, (state, action) => { 
    //   state.loading = true;
    // }).addCase(updatePassword.fulfilled, (state, action) => {
    //   state.loading = false; state.password_changed = true;
    // }).addCase(updatePassword.rejected, (state, action) => {
    //   state.loading = false; state.password_changed = false;
    // })

    // .addCase(updatePasswordByToken.pending, (state, action) => { 
    //   state.loading = true;
    // }).addCase(updatePasswordByToken.fulfilled, (state, action) => {
    //   state.loading = false; state.password_updated_by_token = true;
    // }).addCase(updatePasswordByToken.rejected, (state, action) => {
    //   state.loading = false; state.password_updated_by_token = false;
    // })

    // .addCase(sendPasswordToken.pending, (state, action) => { 
    //   state.loading = true;
    // }).addCase(sendPasswordToken.fulfilled, (state, action) => {
    //   state.loading = false; state.password_token_sent = true;
    // }).addCase(sendPasswordToken.rejected, (state, action) => {
    //   state.loading = false;
    // })

    // .addCase(confirmUserAccount.pending, (state, action) => { 
    //   state.loading = true;
    // }).addCase(confirmUserAccount.fulfilled, (state, action) => {
    //   state.loading = false; state.account_confirmed = true;
    // }).addCase(confirmUserAccount.rejected, (state, action) => {
    //   state.loading = false;
    // });
  },
});

export default authSlice.reducer;
