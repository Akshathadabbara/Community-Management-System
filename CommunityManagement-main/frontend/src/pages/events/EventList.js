import React, { useState } from 'react';
import ModeRoundedIcon from '@mui/icons-material/ModeRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import { useDispatch, useSelector } from 'react-redux';
import UpdateEventModal from './UpdateEventModal';
import { deleteEvent } from '../../redux/events/event.action';
import { useNavigate } from 'react-router-dom';

function EventList() {
    const societyId = useSelector(store => store.auth.userDetails?.societyId);
    const allEvents = useSelector(store => store.event?.events);
    const events = allEvents.filter(event => event.societyId === societyId);
    const [selectedEvent, setSelectedEvent] = useState(null); // Store the selected event
    const role = useSelector(store => store.auth.user?.role);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const deleteEventHandler = (eventId) => {
        dispatch(deleteEvent(eventId));
    };

    const handleOpenModal = (event) => {
        setSelectedEvent(event); // Set the selected event
    };

    const handleCloseModal = () => {
        setSelectedEvent(null); // Clear the selected event
    };

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        
        return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
    };

    return (
        <div className='p-5'>
            {events?.length > 0 && events.map((event) => {
                return (
                    <div className='flex bg-white shadow-lg p-3 text-cyan-950 mb-5' key={event.eventId}>
                        <div className='flex flex-row space-x-5 w-4/5 cursor-pointer items-center' onClick={() => navigate(`/event-feedback/${event.eventId}`)}>
                            <div className='w-1/6'><img src={event.eventImage} className='w-[5.5rem] h-[5.5rem]' /></div>
                            <div className='flex flex-col space-y-3 justify-center w-5/6'>
                                <h1 className='font-bold text-md'>{event.eventName}</h1>
                                <p className='text-sm'>{event.eventDetails}</p>
                            </div>
                        </div>
                        <div className='w-1/5 flex flex-col items-end justify-around'>
                            <div className='text-xs'>
                                <p>{formatDateTime(event.eventDate)}</p>
                            </div>
                            {role === "Admin" ? (
                                <div className='flex space-x-2'>
                                    <button
                                        className='text-white bg-cyan-950 rounded-full h-[1.5rem] w-[1.5rem]'
                                        onClick={() => handleOpenModal(event)} // Pass the event being edited
                                    >
                                        <ModeRoundedIcon fontSize="10px" />
                                    </button>
                                    <button
                                        className='text-white bg-cyan-950 rounded-full h-[1.5rem] w-[1.5rem]'
                                        onClick={() => deleteEventHandler(event.eventId)}
                                    >
                                        <DeleteRoundedIcon fontSize="10px" />
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    </div>
                );
            })}
            {selectedEvent && (
                <UpdateEventModal
                    open={!!selectedEvent}
                    close={handleCloseModal}
                    event={selectedEvent}
                />
            )}
        </div>
    );
}

export default EventList;
