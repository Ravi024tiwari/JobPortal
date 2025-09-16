import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "./AuthSlice.js";
import Jobslice from "./JobSlice.js";
import CompanySlice from "./CompanySlice.js";
import storage from "redux-persist/lib/storage";
import ApplicationSlice from "./ApplicationSlice.js"
import { combineReducers } from "redux";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
};
const reducer = combineReducers({
  auth: AuthSlice, //Here we make the AuthStore from where we select and dispatch the data into store
  Job: Jobslice, //here we set the Jobs Slice of that user
  company: CompanySlice,
  application:ApplicationSlice,//Here we make the companySlice as well
});
const persistedReducer = persistReducer(persistConfig, reducer); //here we persistedReducer for Store

//now make the store of Redux
const store = configureStore({
  //   reducer:persistedReducer//here we config that store as well
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store; //Here we export that store such that we make the stateManagement to it..
