import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { IBankTransactionType } from "../../types/statement";
import type { IAuditLog } from "../../types/auditLog";

const initialState: IBankTransactionType = {
  autoMatched: [],
  questionable: [],
  unmatched: [],
};

export const statementSlice = createSlice({
  name: "statements",
  initialState,
  reducers: {
    setData: (_, action: PayloadAction<IBankTransactionType>) => {
      return action.payload;
    },

    clearData: () => {
      return {
        autoMatched: [],
        questionable: [],
        unmatched: [],
      };
    },

    createAuditLog(state, action: PayloadAction<IAuditLog>) {
      const match = [
        ...state.autoMatched,
        ...state.questionable,
        ...state.unmatched,
      ].find((i) => i.tx_id === action.payload.tx_id);

      if (match) {
        match.auditLog = action.payload;
      }
    },
  },
});

export const { setData, createAuditLog, clearData } = statementSlice.actions;

export default statementSlice.reducer;
