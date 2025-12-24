import { useEvents } from "../context/EventContext"
import { Link } from "react-router-dom"

const Home = () => {
  const { events } = useEvents()

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Upcoming Events</h2>

      {events.length === 0 && <p>No events available</p>}

      {events.map(event => (
        <div key={event.id} className="event-card">
          <h3>{event.title}</h3>
          <p><b>Date:</b> {event.date} | <b>Location:</b> {event.location}</p>
          <p>{event.description}</p>
          <Link to={`/event/${event.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Home
