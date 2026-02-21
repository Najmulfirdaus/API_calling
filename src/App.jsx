import axios from 'axios'
import { useState } from 'react';

const App=()=>{           //ASYNC AWAIT
                       // async function getdata(){
                 //   const response= await fetch("https://jsonplaceholder.typicode.com/todos/1");
                     //   console.log(response)
                            // }
                      //                                       const getdata=async()=>{
                              //   
                  //               const response= await fetch("https://jsonplaceholder.typicode.com/todos/1");
                    //                     // console.log(response)
                  //                        const data= await response.json()
                     //                                       console.log(data) 

// const getdata=async()=>{
//  const response=await fetch('https://jsonplaceholder.typicode.com/todos/');
//  const data= await response.json()
//  console.log(data);
// }
//AXIOS

// const getdata=async()=>{
//   const {data}=await axios.get('https://jsonplaceholder.typicode.com/users')//destructing
//   // console.log(response.data);
//   console.log(data);
  
// }

//using data of api
const[data,setdata]=useState([])
const getdata=async()=>{
  const response=await axios.get("https://picsum.photos/v2/list") ;
  console.log(response)
  setdata(response.data);
}

return( <div>
  
  
  <button onClick={getdata}>Data</button>
  <div>
         {data.map(function(elem,idx){
           return <h3>hello {elem.author} having {idx}</h3>
         })}
  </div>
 </div>


)}
export default App