import { configureStore } from "@reduxjs/toolkit";

import statementSlice from "./slices/statementSlice";

export const store = configureStore({
  reducer: {
    statements: statementSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
