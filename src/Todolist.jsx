import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';


export default function Todolist(){
  let [todo,setTodo] =useState([{task:"sample task" , id:uuidv4()}]);
let [text,setText]   = useState(" ");

let update=()=>{
    setTodo((prevTodo)=>{ 
      return[...prevTodo, {task:text , id: uuidv4()}]  
    }) // closur problem ko avoide krne k liye hm functional form of setState ka use krte hai   jisse hmesa latest state milega ,
    //  isse closur epurana state acces nhi krega   

    setText(""); // Input clear karne ke liye
};
let itemDelete=(id)=>{
  setTodo((prevTodo) =>{  
     return prevTodo.filter((item)=>{ 
    return item.id !==id}                  // filter ek nya array return krta hai , aur hmne object k andr value me koi change bhi nhi kiya sirf condition evaluate 
  )} )}                                    // kiya hai agr condition true hai to element naye array me add hoga agr condition false hai to nye array me nhi add hoga 
                                           /// aur filter nya array return krta h is liye react todo me  change ko detect krke app re-render kra dega 


let trackTheInput=(event)=>{
      setText (event.target.value);
 };
 
 let uppercaseall=()=>{
setTodo((prevTodo)=> {
   return prevTodo.map((el)=>{                       // map bhi nya array return krta h
    return{ ...el  , task:el.task.toUpperCase() } // yha pr jb todo pr map function lagaya to yah function array
                                                //  ke hr element pr exexute hoga jo kuchh changement krega 
                          //  pr yha  bhi elment ek variable ki trh h jo object ko store kiya h,aur map hr element object pr chlega jo array k ander object 
                          // element  return kr rha hai aur us object k ander kuch modiy kr rha h
  })})};

 let lovercaseall=()=>{
setTodo((prevTodo)=> {
   return prevTodo.map((el)=>{
    return{ ...el  , task:el.task.toLowerCase() }
  })})};

let upperCaseOne = (id) => {
  setTodo((prevTodo) =>{
   return prevTodo.map((el) =>{
      return el.id === id ? { ...el, task: el.task.toUpperCase() } : {...el , task:el.task}
  })})};

// jaise hmne input box me t press kiya to ek on change event
//  ek function ko call kiya jo text ki value set kr rha h, state me ab react re render hoga 
//kyoki text ki value change ho gai jis vjh se text ki value t ho gai hai aur , input me jo avlue assigne h wo t bn k show ho rha h , input box me


return(
    <div>

    <h1>................Hiii Add Your list................ </h1>
    <input type="text" value={text} onChange={trackTheInput} /><br></br><br></br>
    <button onClick={update}>add</button><br></br>
    
    <hr></hr>
    <ul>
           {
            todo.map((el)=>{ return <li key={el.id}><span>{el.task}</span>&nbsp;&nbsp;&nbsp;<button  onClick={()=>itemDelete(el.id)}>Delete</button>
            &nbsp;<button onClick={()=>upperCaseOne(el.id)}>upperCaseone</button> </li>})
           }   {/* el.id aur el.task ka upyog hmne todo array ke ander element object k ander se value acces krne k liye use kiya,
             hme itemdelete(el.id) is liye krna pda kyoki item delete k andr id as argument pas krni h , pr ye hmara function 
           phli bar hi component k render hote hi call ho jyga bina button click kiye huye , kyoki agr hm itemDelete function 
           as refrence pass krenge to argument as id pass nhi kr payenge , ...hm argument me id bhi pass kr de aur hmara function 
           button click krne pr hi execute ho is liye onclick ko as function banana pda , ab jb button click hoga to itemDelete(el.id)
           function execute hoga  */}

    </ul>&nbsp;
<hr></hr><hr></hr>
    <button onClick={uppercaseall}>UpperCase</button><br></br>
    <hr></hr>
    <button onClick={lovercaseall}>lowerCase</button>
    


        
    </div>
)





}