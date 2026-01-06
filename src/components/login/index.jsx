import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import './index.css';

const Login = ()=>{
    
    const navigate = useNavigate();
    
    useEffect(()=>{
        const token = Cookies.get("myToken");
        if(token !== undefined){
            navigate("/");
        }
    })

const [allvalues, setValues] = useState({
    username: "",
    password:"",
    err_msg:""
});
const onSumbmitUserDetails= async(e)=>{
    e.preventDefault();

    const api = "https://apis.ccbp.in/login";

    const userDetails = {
        username : allvalues.username,
        password : allvalues.password
    }

    const options ={
        method : "Post",
        body: JSON.stringify(userDetails)
    }
    try{
        const response = await fetch (api, options);
        const data = await response.json();
        console.log(data);
        if(response.ok){
            setValues({...allvalues, err_msg: ""});

            Cookies.set("myToken", data.jwt_token);
        }
        else{
            setValues({...allvalues, err_msg: data.error_msg});
        }

    }
    catch(error){
        console.log(error);
    }
}
    return (
        <div className='logincss'>
            <h1 className='p-4'>Login Page</h1>
            <form style={{width:"40%"}} className='border p-4 shadow rounded loginform' onSubmit={onSumbmitUserDetails}>
            <div className="form-group">
                <label htmlFor="exampleInputEmail1">Username</label>
                <input type="text" className="form-control" id="exampleInputEmail1" onChange={(e)=>{setValues({...allvalues, username: e.target.value})}} placeholder='Enter Your Username' />
                <small id="emailHelp" className="form-text text-muted">We'll never share your Username with anyone else.</small>
            </div>

            <div className="form-group">
                <label htmlFor="exampleInputPassword1">Password</label>
                <input type="password" className="form-control" id="exampleInputPassword1" onChange={(e)=>{setValues({...allvalues, password: e.target.value})}} placeholder='Enter Your Password' />
            </div>

            <button type="submit" className="btn btn-primary">Login</button>
            <br/>
            <b className='text-danger errmsg'>{allvalues.err_msg}</b>
            </form>
        </div>
    )
}

export default Login;