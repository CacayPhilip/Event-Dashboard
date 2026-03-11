import EventCard from "./EventCard";
import "./App.css";

function App() {

  const events = [
    {
      eventName: "Mobile Legends Tournament",
      venue: "University Auditorium",
      date: "March 20, 2026",
      organizer: "IT Department",
      capacity: 100,
      registeredStudents: ["Brent Lingad", "Crawford Sad-ang", "Sean Alexis"]
    },

    {
      eventName: "Leadership Seminar",
      venue: "Conference Hall",
      date: "March 20, 2026",
      organizer: "Student Council",
      capacity: 80,
      registeredStudents: ["Philip John", "Brent Lingad", "Crawford Sad-ang", "Sean Alexis"]
    },

    {
      eventName: "Sports Fest",
      venue: "University Gym",
      date: "March 20, 2026",
      organizer: "Sports Office",
      capacity: 150,
      registeredStudents: ["Brent Lingad", "Crawford Sad-ang", "Sean Alexis"]
    }
  ];

  return (
    <div className="dashboard">

      <h1>University Event Registration Dashboard</h1>

      <div className="event-grid">
        {events.map((event, index) => (
          <EventCard
            key={index}
            eventName={event.eventName}
            venue={event.venue}
            date={event.date}
            organizer={event.organizer}
            capacity={event.capacity}
            registeredStudents={event.registeredStudents}
          />
        ))}
      </div>

    </div>
  );
}

export default App;