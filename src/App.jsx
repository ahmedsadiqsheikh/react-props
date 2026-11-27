
import "./App.css";
import Card from "./card.jsx";

function App() {

  const students = [
    {
     
      name: "Ahmed",
      course: "Web Development",
      age: 18
    },
    {
      id: 2,
      name: "Samad",
      course: "React JS",
      age: 18
    },
    {
      
      name: "Shayan",
      course: "JavaScript",
      age: 18
    },
    {
    
      name: "Hadi",
      course: "Node.js",
      age: 17
    }
  ];

  return (
    <div className="container">

      <h1>Student Cards</h1>

      <div className="card-container">

        {students.map((student) => (
          <Card
            
            name={student.name}
            course={student.course}
            age={student.age}
          />
        ))}

      </div>

    </div>
  );
}

export default App;
