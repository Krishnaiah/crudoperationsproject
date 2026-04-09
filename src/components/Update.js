import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";


export default function Update(){

    const {id} = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');

    // const [person, setPerson] = useState([]);


    useEffect(()=>{
        const persons = JSON.parse(sessionStorage.getItem('data'));
        const person = persons.find((person)=>(String)(person.id) === id);
        setName(person.name);
        setAge(person.age);
        setAddress(person.address);

    },[])
    const updatePerson =() =>{
        const person = {id, name, age, address};
        const persons = JSON.parse(sessionStorage.getItem('data'));
        const finalPersons = persons.map((p)=> (String)(p.id) === id ? person : p);
        sessionStorage.setItem('data', JSON.stringify(finalPersons));
        navigate('/readall');
    }


    return(<>
        {/* <form>
            <h1> Update Person </h1>

            Name : <input type="text" value ={name} onChange = {(e) => setName(e.target.value)} /> <br />
            Age : <input type="text" value= {age} onChange = {(e) => setAge(e.target.value)} /> <br />
            Address : <input type="text"  value = {address} onChange = {(e) => setAddress(e.target.value)} /> <br />
            <button onClick = {() => navigate('/readAll')} type = "button"  > Cancel </ button>
            <button onClick={updatePerson} type = "button">Update</button>
            <Link to = {`/delete/${id}`}>Delete The Record</Link> <br />
            <Link to ="/create" > Create </Link>
            <Link to = "/readAll" > ReadAll</Link>
        </form> */}
                <form className="update-form">
                        <h1>Update Person</h1>

                        <label>Name:</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

                        <label>Age:</label>
                        <input type="text" value={age} onChange={(e) => setAge(e.target.value)} />

                        <label>Address:</label>
                        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />

                        <div className="button-group">
                            <button onClick={() => navigate('/readAll')} type="button">Cancel</button>
                            <button onClick={updatePerson} type="button">Update</button>
                        </div>

                        <div className="link-group">
                            <Link to={`/delete/${id}`} className="nav-link">Delete The Record</Link>
                            <Link to="/create" className="nav-link">Create</Link>
                            <Link to="/readAll" className="nav-link">ReadAll</Link>
                        </div>
                </form>

</>)
}