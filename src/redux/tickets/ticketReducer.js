import { BUY_TICKET } from "./ticketTypes";

const initialState = {
    availableTickets: 50,
};

const ticketReducer = (state = initialState, action) => {
    switch (action.type) {
        case BUY_TICKET:
            return {
                ...state,
                availableTickets: state.availableTickets - action.payload,
            };

        default:
            return state;
    }
};

export default ticketReducer;