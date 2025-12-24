import { useEvents } from "../context/EventContext"

const Dashboard = () => {
  const { bookings, events } = useEvents()

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings yet</p>}

      <ul>
        {bookings.map((id, index) => {
          const event = events.find(e => e.id === id)
          return <li key={index}>{event?.title}</li>
        })}
      </ul>
    </div>
  )
}

export default Dashboard
