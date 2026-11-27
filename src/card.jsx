function Card({ name, course, age }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Age: {age}</p>
  
    </div>
  );
}

export default Card;