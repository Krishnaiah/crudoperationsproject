import { Link, useNavigate, useParams } from "react-router-dom";


export default function Delete(){
       const navigate = useNavigate()
       const {id} = useParams();
       const persons = JSON.parse(sessionStorage.getItem('data'));
       const person = persons.find(p => (String)(p.id) === id) ;
       
       const deletePerson = () => {
       const  persons = JSON.parse(sessionStorage.getItem('data'));
       const newPersons = persons.filter((p) => String(p.id) !== id);
       sessionStorage.setItem('data', JSON.stringify(newPersons));
       navigate('/readAll')
       }
       return (<>
       {/* <form> 
           <h1>{person.name} Record </h1>
           Name : {person.name} <br />
           Age : {person.age} <br />
           Address : {person.address} <br />
           <button onClick={deletePerson}>Delete</button>
           <Link to = {`/update/${id}`}>Update The Record</Link> &nbsp;
           <Link to = {`/delete/${id}`}>Delete The Record</Link> <br />
           <Link to ="/create" > Create </Link> &nbsp;
           <Link to = "/readAll" > ReadAll</Link>
        </form> */}
        <form className="person-form">
            <h1>{person.name} Record</h1>
            <p><strong>Name:</strong> {person.name}</p>
            <p><strong>Age:</strong> {person.age}</p>
            <p><strong>Address:</strong> {person.address}</p>
            
            <button type="button" onClick={deletePerson} className="btn btn-delete">Delete</button>
            
            <div className="link-group">
                <Link to={`/update/${id}`} className="nav-link">Update The Record</Link>
                {/* <Link to={`/delete/${id}`} className="nav-link">Delete The Record</Link> */}
                <Link to="/create" className="nav-link">Create</Link>
                <Link to="/readAll" className="nav-link">ReadAll</Link>
            </div>
        </form>

       </>)
}