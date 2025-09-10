import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user";
import storage from "redux-persist/lib/storage";
import { combineReducers, AnyAction } from "redux";
import { persistReducer, persistStore } from "redux-persist";
// import thunk from "redux-thunk";
// import createWebStorage from "redux-persist/lib/storage/createWebStorage";


// const storage =
//   typeof window === "undefined" ? createNoopStorage() : createWebStorage();
const persistConfig = {
  key: "root",
  // version: 1,
  storage,
};

const allReducers = combineReducers({
  user: userReducer,
});

export type RootState = ReturnType<typeof allReducers>;

const rootReducer = (state: RootState | undefined, action: AnyAction) => {
  return allReducers(state, action);
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/FLUSH',
          'persist/REGISTER',
        ],
      },
    }),
  // middleware: [thunk],
  // devTools: process.env.NODE_ENV !== "production",
});

export const persistor = persistStore(store);
