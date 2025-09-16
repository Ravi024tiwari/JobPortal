import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "sonner";
import store from "./Redux/store.js";
import { Provider } from "react-redux";//we need provider to wrap with the provider to update the store

//Now make the redux should be persisted when we refresh the Browser
import { PersistGate } from "redux-persist/integration/react";
import {persistStore} from "redux-persist";
let persistor = persistStore(store);///Here we make the Redux should be persisted with the Redux 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
    <PersistGate persistor={persistor}>
        <App />
    </PersistGate>
    </Provider>
    <Toaster />
  </StrictMode>
);
