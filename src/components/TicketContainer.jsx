import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { buyTicket } from "../redux/tickets/ticketActions";

function TicketContainer() {
    const dispatch = useDispatch();

    const availableTickets = useSelector(
        (state) => state.availableTickets
    );

    const handleBuy = (count) => {
        dispatch(buyTicket(count));
    };

    return (
        <div>
            <h2>Available Tickets: {availableTickets}</h2>

            <button onClick={() => handleBuy(1)}>
                1 ta chipta sotib olish
            </button>

            <button onClick={() => handleBuy(3)}>
                3 ta chipta sotib olish
            </button>
        </div>
    );
}

export default TicketContainer;