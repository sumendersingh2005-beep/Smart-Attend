import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './events.css';
import dayjs from 'dayjs'; 

const Events = ({ triggerReload }) => {
    const [events, setEvents] = useState([]);

    const fetchEvents = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/events/getE");
            const result = res.data;
            console.log("Fetched response:", result);

            if (Array.isArray(result)) {
                setEvents(result); // If backend returns an array directly
            } else if (Array.isArray(result.data)) {
                setEvents(result.data); // If array is inside a `data` key
            } else {
                setEvents([]); // Fallback to empty array
            }

        } catch (err) {
            console.error("Failed to fetch events", err);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, [triggerReload]);

    return (
        <div className="outer">
            {events.length === 0 ? (
                <p>No events found</p>
            ) : (
                events.map((event, index) => (
                    <div id="rightcondiv2" key={index}>
                        <div id="event-cont-cards">
                            <div id="events-inner-most">
                                <h1 id="event">{event.name}</h1>
                                <p id="p">Date: {dayjs(event.date).format('DD-MM-YY')}</p>
                                <p id="p">Time: {event.time}</p>
                                <p id="p">Location: {event.location}</p>
                                <p id="description">{event.description}</p>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Events;
