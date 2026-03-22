import "./App.css"

function App() {
  
  //before it should be js/ts code
  // let age:number = 35;
  // let username:string ="venkat";
  // let isAdmin:boolean =true;
  // let value:undefined =undefined;
  // let data:null =null;

  //arrays in typescript

  // let numbers: number[] = [10,20,30,40]; //normal array
  // let names: Array<string> =["amit", "ram", "shiva", "jack"]; //generic array
  // let users: [string, number, boolean] = ["ram", 25, true];

  // //object
  // let student: {name:string, course:string}={
  //   name:"ram",
  //   course:"mern stack"
  // }

  // //normal function
  // function add(a:number, b:number):number{
  //   return a+b;
  // }

  // let result = add(50, 100);

  // //arrow function
  // const multiply = (a:number, b:number):number =>{
  //   return a*b
  // }

  // let score:number =75;
  // let grade:string;

  // if(score>90){
  //   grade = "A"
  // }else if(score>60){
  //   grade="B"
  // }else{
  //   grade="C"
  // }

  // //union types
  // let id:number | string;

  // id=100;
  // id = "Student100"

  // let age:number = 20;
  // let name:string = "venkat"

  //internal
  const objStyle={
    color:"green",
    border:"4px solid black",
    padding:"40px",
    margin:"20px"
  }

  return (
    <>
      {/* <h1>Hello world</h1>
      <p>Age:{age}</p>
      <h1>username:{username}</h1>
      <h2>isAdmin:{isAdmin}</h2>
      <h3>value:{value}</h3>
      <h4>data:{data}</h4> */}
{/* 
      <h2>Numbers</h2>
      {numbers.map((num) => (
        <p>{num}</p>
      ))}

      <h2>Generic array</h2>
      {names.map((name)=>(
        <p>{name}</p>
      ))}

      <h2>Tuple array</h2>
      {users.map((user)=>(
        <p>{user}</p>
      ))}

      <h2>Object student</h2>
      <div>
        <h2>Student data</h2>
        <p>{student.course}</p>
        <p>{student.name}</p>
      </div>

      <h1>Add the values:{result}</h1>
      <h2>Multiply the values:{multiply(10,20)}</h2> */}

      {/* <h1>Grade: {grade}</h1>
      <h2>ID:{id}</h2> */}

      <h1 style={{color:"green",border:"4px solid black", padding:"40px", margin:"20px"
      }}>adding some styles</h1>

      <h1 style={objStyle}>adding some style</h1>

      <h2 className="venkat">heading 2</h2>
    </>
  )
}

export default App
