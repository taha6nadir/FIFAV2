import { createStore, applyMiddleware } from "redux";
import { loggerMiddleware } from "./Middleware/loggerMiddleware";
import { thunk } from "redux-thunk";
import { rootReducer } from "./RootReducer";

export const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));