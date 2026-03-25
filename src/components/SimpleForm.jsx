import { useState } from "react";

export default function SimpleForm(){
    
    const [firstname, setFirstName] = useState('');
    const[lastname, setLastName]= useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({firstname, lastname,email, password});
    };
    
    
    
    
    
    return(
  <form onSubmit={handleSubmit}>
    <h2>Signup Form</h2>
   <div>
    <label htmlFor="firstname">First Name:</label>
    <input id="firstname" type="text" value={firstname} onChange={(e) => setFirstName(e.target.value)}/>
   </div>
   <div>
    <label htmlFor="lastname">Last Name:</label>
    <input id="lastname" type="text" value={lastname} onChange={(e)=> setLastName(e.target.value)} />
   </div>
   <div>
    <label htmlFor="email">Email: </label>
    <input id="email" type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
   </div>
   <div>
    <label htmlFor="password">Password: </label>
    <input  id="password" type="text" value={password} onChange={(e)=>setPassword(e.target.value)} />
   </div>
   <button type="submit">Submit</button>

  </form>


    );
}