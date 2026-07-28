

const students = [
  { name: "Samuel", course: "Computer Science", score: 85 },
  { name: "Tunde", course: "Mathematics", score: 45 },      
  { name: "Williams", course: "Physics", score: 66 },
  { name: "Victoria", course: "Literature", score: 49 },     
  { name: "Ade", course: "Yoruba", score: 56 }         
];


function logPassedStudents(studentList) {
  console.log(">> Passed Students! ");
  
 
  for (let i = 0; i < studentList.length; i++) {
    

    if (studentList[i].score >= 50) {
      console.log(`${studentList[i].name} passed ${studentList[i].course} with a score of ${studentList[i].score}.`);
    }
    
  }
}


logPassedStudents(students);