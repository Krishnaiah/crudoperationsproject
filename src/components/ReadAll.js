import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import './ReadAll.css'

export default function ReadAll(){
    
    const [data, setData] = useState([])
    
    useEffect(() =>{
        setData(JSON.parse(sessionStorage.getItem("data")))

    },[]);

    
    return(<>
            <table border = '1'>
                <thead>
                    <tr>
                        <td> Id </td>
                        <td> Name </td>
                        <td> Age </td>
                        <td> Address </td>
                        <td> Read </td>
                        <td> Update </td>
                        <td> Delete </td>
                    </tr>
                </thead>
                <tbody>
                    {data.map((person) => 
                    <tr key ={person.id}>
                        <td> {person.id} </td>
                        <td> {person.name} </td>
                        <td> {person.age} </td>
                        <td> {person.address} </td>
                        <td> <Link to = {`/read/${person.id}`}> Read </Link> </td>
                        <td> <Link to = {`/update/${person.id}`}> Update </Link> </td>
                        <td> <Link to = {`/delete/${person.id}`}> Delete </Link> </td>
                    </tr>)}
                </tbody>
            </table>
            <Link to = "/create"> Create </Link>


    </>)
}