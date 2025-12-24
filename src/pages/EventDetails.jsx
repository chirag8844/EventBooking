import { useParams } from "react-router-dom"
import { useEvents } from "../context/EventContext"

const EventDetails = () => {
  const { id } = useParams()
  const { events, bookEvent } = useEvents()
  const event = events.find(e => e.id === Number(id))
  if (!event) return <p>Event not found</p>

  return (
    <div className="container">
      <div className="event-card">
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <p><b>Date:</b> {event.date}</p>
        <p><b>Location:</b> {event.location}</p>
        <p><b>Seats Available:</b> {event.seats}</p>
        <button onClick={() => bookEvent(event.id)}>Book Seat</button>
      </div>
    </div>
  )
}

export default EventDetails
