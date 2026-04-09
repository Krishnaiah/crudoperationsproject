import logo from './logo.svg';
import './App.css';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function App() {

  useEffect(() =>{
    const persons = [
      {"id" : '1', "name" : "Krishna", "age" : 21, "address" : "BTM"},
      {"id" : '2', "name" : "raghu", "age" : 20, "address" : "AP"},
      {"id" : '3',"name" : "Krishna", "age" : 21, "address" : "BTM"}
  ]
    sessionStorage.setItem("data", JSON.stringify(persons));
    // while storing data in the session object store the data in the form  of string
  }, [])
  return (
    <>
      <h1> Welcome to the Listing App</h1>
      <Link to="/create" > Create</Link> &nbsp;&nbsp;
      <Link to="/readAll" > ReadAll</Link>
    </> 
  );
}

export default App;
