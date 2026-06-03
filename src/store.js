import { createStore } from "redux";
import ticketReducer from "./redux/tickets/ticketReducer";

const store = createStore(ticketReducer);

export default store;