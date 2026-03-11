type StudentListProps = {
  registeredStudents: string[];
};

function StudentList({ registeredStudents }: StudentListProps) {
  return (
    <>
      <h4>Registered Students</h4>
      <ul>
        {registeredStudents.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </>
  );
}

export default StudentList;