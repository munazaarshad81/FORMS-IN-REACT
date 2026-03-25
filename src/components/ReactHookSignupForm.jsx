import { useForm } from "react-hook-form";

export default function ReactHookForm(){
    
    const {register, handleSubmit, formState: {errors}} =  useForm();
    
    const onSubmit = (data) =>{
        console.log(data);
    };
    

    
    return(
     <form onSubmit={handleSubmit(onSubmit)} style={{maxWidth: "400px", margin:"20px auto", padding:"20px auto", border:"1px solid #ccc", borderRadius:"8px"}}> 
     <h2>SIGN UP FORM</h2>
     <div style={{marginBottom:"10px"}}>
        <label htmlFor="">First Name:</label>
        <input type="text" {...register('firstname',{
            required:"First name is required"
        })} />  
        {errors.firstname && <p style={{color:'red'}}>{errors.firstname.message}</p>} 
     </div>

     <div style={{marginBottom:"10px"}}>
        <label htmlFor="">Last Name:</label>
        <input type="text" {...register('lastname',{
            required:"Last name is required."
        })} />
        {errors.lastname && <p style={{color:'red'}}>{errors.lastname.message}</p>}
     </div>

     <div style={{marginBottom:"10px"}}>
        <label htmlFor="">Email: </label>
        <input type="text" {...register('email',{
            required:"Email is required",
            pattern:{value: /^\S+@\S+$/i, message: "Invalid email"}
        }
        )} />
        {errors.email && <p style={{color:'red'}}>{errors.email.message}</p>}
     </div>

     <div style={{marginBottom:"10px"}}>
        <label htmlFor="">Password:</label>
        <input type="password" {...register('password',
            {
                required:"Password is required",
                minLength:{
                    value:6, 
                    message:"Password must be atleast 6 characters."
                }
            }
        )} />
        {errors.password && <p style={{color:'red'}}>{errors.password.message}</p>}
     </div>
     <button type="submit">Submit Form</button>


     </form>
    );
}

 