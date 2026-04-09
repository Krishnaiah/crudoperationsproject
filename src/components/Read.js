import { useEffect } from "react";
import { Link, useParams } from "react-router-dom"
import './Read.css'

export default function Read(){

    const {id} = useParams();
    const persons = JSON.parse(sessionStorage.getItem('data'));
    const person = persons.find(person => String(person.id) === id) ;
    
    return (<>
        {/* <h1>{person.name} Record </h1>
        Id : {person.id} <br />
        Name : {person.name} <br />
        Age : {person.age} <br />
        Address : {person.address} <br />
        <Link to = {`/update/${person.id}`}>Update The Record</Link> &nbsp;
        <Link to = {`/delete/${person.id}`}>Delete The Record</Link> <br />
        <Link to ="/create" > Create </Link>
        <Link to = "/readAll" > ReadAll</Link> */}

        <div className="person-detail">
                <h1>{person.name} Record</h1>
                <p><strong>Id:</strong> {person.id}</p>
                <p><strong>Name:</strong> {person.name}</p>
                <p><strong>Age:</strong> {person.age}</p>
                <p><strong>Address:</strong> {person.address}</p>

                <div className="link-group">
                    <Link to={`/update/${person.id}`} className="nav-link">Update The Record</Link>
                    <Link to={`/delete/${person.id}`} className="nav-link">Delete The Record</Link>
                    <Link to="/create" className="nav-link">Create</Link>
                    <Link to="/readAll" className="nav-link">ReadAll</Link>
                </div>
        </div>

    </>)
}