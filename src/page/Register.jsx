import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; 
import { AuthContext } from './AuthProvider'; 

const Register = () => {
  const { findUser, setUser, profile, user} = useContext(AuthContext); 

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(name, photo, email, password);

    findUser(email, password)
      .then((result) => {
        console.log(result.user);
        profile({displayName: name, photoURL: photo})
        .then(() => {
            setUser({...user, displayName: name, photoURL: photo})
        })
        .catch((error) => {
          console.log(error)
        })
        
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="flex justify-center ">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h1 className="font-bold text-2xl text-center">Register Your Account</h1>
        <div className="card-body">
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input type="text" className="input" name="name" placeholder="Name" />

              <label className="label">Photo URL</label>
              <input type="text" className="input" name="photo" placeholder="Photo URL" />

              <label className="label">Email</label>
              <input type="email" className="input" name="email" placeholder="Email" />

              <label className="label">Password</label>
              <input type="password" className="input" name="password" placeholder="Password" />

              <button className="btn btn-neutral mt-4">Register</button>
              <p className="text-[15px] font-semibold text-center py-4">
                Already have an account?{' '}
                <Link className="text-red-500" to="/auth/login">
                  Login
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
