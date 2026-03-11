import StudentList from "./StudentList";

type EventCardProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
};

function EventCard(props: EventCardProps) {
  return (
    <section className="event-card">

      <h2>{props.eventName}</h2>

      <p><b>Venue:</b> {props.venue}</p>
      <p><b>Date:</b> {props.date}</p>
      <p><b>Organizer:</b> {props.organizer}</p>
      <p><b>Capacity:</b> {props.capacity}</p>
      <p><b>Total Registered:</b> {props.registeredStudents.length}</p>

      <StudentList registeredStudents={props.registeredStudents} />

    </section>
  );
}

export default EventCard;