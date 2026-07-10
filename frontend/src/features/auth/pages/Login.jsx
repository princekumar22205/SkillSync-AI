import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';


const Login = () => {
  
  const { loading, handleLogin}=useAuth()
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    navigate('/')
  };

  if(loading){
    return (<main>
        <h1>Loading....</h1>
    </main>)
  }

  return (
    <main className='min-h-screen w-full flex items-center justify-center'>
      <div className='w-full max-w-md rounded-3xl p-8 shadow-lg'>
        <h1 className='mb-6 text-center text-4xl font-semibold'>Login</h1>

        <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-2'>
            <label htmlFor="email" className='text-[20px]'>Email</label>
            <input
              className='h-[40px] rounded-[10px] border outline-none border-slate-300 bg-white px-3 text-slate-900 placeholder:text-slate-400 '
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

          <button className='rounded-full bg-red-500 h-[50px] active:scale-x-105 ease-in-out'>Login</button>
        </form>

        <p>
          Don't have an account?{' '}
          <Link to={'/register'} className='text-red-500'>Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;