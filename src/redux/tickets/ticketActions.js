import { BUY_TICKET } from "./ticketTypes";

export const buyTicket = (count) => {
    return {
        type: BUY_TICKET,
        payload: count,
    };
};