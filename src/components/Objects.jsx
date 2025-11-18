
import student from "../assets/images/student.jpg";


const Objects = () => {
  const students1 = {
    name: "Yugan",
    std: "lkg",
    sec: "B",
    photo: student   
  }
  return (
    <>
    <div className="students" >
        <h2>Student Details Using Objects</h2>
      <p>Student Name : {students1.name}</p>
      <p>Student class : {students1.std}</p>
      <p>Student sec : {students1.sec}</p>
      <p>Student photo :</p>
      <img src={students1.photo} alt="student" style={{ width: "120px", height: "120px", borderRadius: "10px" }}  />
    </div>
</>

  )
}

export default Objects;
