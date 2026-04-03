import React,{useState} from 'react'
import'../Login/login.module.css'
import Input from '../../components/Input/Input'
import CommonButton from '../../components/Button/CommonButton'
import Card from '../../components/Card/Card'

const Login = () => {
    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    // console.log("Change",username)
  return (
    <div className='container'>
     <div className="cardContainer">
       <Card>
            <div style={{
              padding:'5px 10px',
              display:'flex',
              flexDirection:'column',
              alignItems:'center',
              gap:'1em',
              justifyContent:'center',
              height:'100%'
            }}>
          <Input label="Username" placeholder = "Enter Username" type='text' value={username} onChange={(e)=>setUsername(e.target.value)}/>
           <Input label="Password" placeholder = "Enter Password" type='password' value={username} onChange={(e)=>setUsername(e.target.value)}/>
           <CommonButton variant='primary' title = "Login" onClick={()=>handleLogin()} disable={false}/>
            </div>
       </Card>
      </div> <div className="cardContainer">
       <Card>
            <div style={{
              padding:'5px 10px',
              display:'flex',
              flexDirection:'column',
              alignItems:'center',
              gap:'1em',
              justifyContent:'center',
              height:'100%'
            }}>
          <Input label="Username" placeholder = "Enter Username" type='text' value={username} onChange={(e)=>setUsername(e.target.value)}/>
           <Input label="Password" placeholder = "Enter Password" type='password' value={username} onChange={(e)=>setUsername(e.target.value)}/>
           <CommonButton variant='primary' title = "Login" onClick={()=>handleLogin()} disable={false}/>
            </div>
       </Card>
      </div>
    </div>
  )
}

export default Login