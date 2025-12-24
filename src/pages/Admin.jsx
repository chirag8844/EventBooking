import { useEvents } from "../context/EventContext"
import { useState } from "react"

const Admin = () => {
  const { events, setEvents } = useEvents()
  const [title, setTitle] = useState("")

  const addEvent = () => {
    setEvents([
      ...events,
      {
        id: Date.now(),
        title,
        date: "2025-05-01",
        location: "Online",
        seats: 50,
        description: "New Event"
      }
    ])
    setTitle("")
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Event title"
      />
      <button onClick={addEvent}>Add Event</button>
    </div>
  )
}

export default Admin
