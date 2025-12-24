import { createContext, useContext, useState } from "react"
import { events as initialEvents } from "../data/events"

const EventContext = createContext()

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(initialEvents)
  const [bookings, setBookings] = useState([])

  const bookEvent = (eventId) => {
    setBookings([...bookings, eventId])
  }

  return (
    <EventContext.Provider value={{ events, bookings, bookEvent }}>
      {children}
    </EventContext.Provider>
  )
}

export const useEvents = () => useContext(EventContext)
