import { legacy_createStore as createStore } from "redux";
import userreducer from "./reducer";
const store = createStore(userreducer);
export default store ;
