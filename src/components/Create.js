import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Create.css';

export default function Create() {

    const navigate = useNavigate();

    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');

    // const [person, setPerson] = useState([]);

    const addPerson =() =>{
        const person = {id, name, age, address};
        const persons = JSON.parse(sessionStorage.getItem('data'));
        const finalPersons = [...persons,person];
        sessionStorage.setItem('data', JSON.stringify(finalPersons));
        navigate('/readall');
        console.log("Person created with below details  : " + JSON.stringify(person));
    }


    return(<>
    <form>
       <h1> Add new Person </h1>

       Id : <input type="text" onChange = {(e) => setId(e.target.value)} /> <br />
       Name : <input type="text" onChange = {(e) => setName(e.target.value)} /> <br />
       Age : <input type="text" onChange = {(e) => setAge(e.target.value)} /> <br />
       Address : <input type="text" onChange = {(e) => setAddress(e.target.value)} /> <br />

       <button onClick={addPerson} type = "button"> Add Person </button>
     </form>
    </>)
}