import { useForm } from "react-hook-form";
export default function LoginForm(){
    
    const {register, handleSubmit} = useForm();

    const onSubmit = (data)=> {
        console.log("Login data:", data);
    };
    return(
    <form onSubmit={handleSubmit(onSubmit)}>
        <h2>LOGIN</h2>
        <div>
        <label htmlFor="">Email:</label>
        <input type="text" {...register('email')} />
        </div>
        <div>
        <label>Password:</label>
        <input type="password" {...register('password')} />
        </div>
        <button type="submit">Submit Login</button>
    </form>



    );
}