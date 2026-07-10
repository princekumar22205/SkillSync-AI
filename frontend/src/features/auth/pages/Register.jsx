import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const Register = () => {

  const navigate= useNavigate
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const {loading, handleRegister} = useAuth()

  const handleSubmit = async(e) => {
    e.preventDefault();
    await handleRegister({username, email, password });
    navigate("/")
  };

  if(loading){
    return (<main>
        <h1>Loading....</h1>
    </main>)
  }

  return (
    <main className='min-h-screen w-full flex items-center justify-center'>
      <div className='w-full max-w-md rounded-3xl p-8 shadow-lg'>
        <h1 className='mb-6 text-center text-4xl font-semibold'>Register</h1>

        <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-2'>
            <label htmlFor="username" className='text-[20px]'>Username</label>
            <input
              className='h-[40px] rounded-[10px] border outline-none border-slate-300 bg-white px-3 text-slate-900 placeholder:text-slate-400'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="username"
              name='username'
              placeholder='Enter Username'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="email" className='text-[20px]'>Email</label>
            <input
              className='h-[40px] rounded-[10px] border outline-none border-slate-300 bg-white px-3 text-slate-900 placeholder:text-slate-400'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name='email'
              placeholder='Enter email address'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="password" className='text-[20px]'>Password</label>
            <input
              className='h-[40px] rounded-[10px] border outline-none border-slate-300 bg-white px-3 text-slate-900 placeholder:text-slate-400'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name='password'
              placeholder='Enter password'
            />
          </div>

          <button className='rounded-full bg-red-500 h-[50px] active:scale-x-105 ease-in-out'>Register</button>
        </form>

        <p>
          Don't have an account?{' '}
          <Link to={'/login'} className='text-red-500'>Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;