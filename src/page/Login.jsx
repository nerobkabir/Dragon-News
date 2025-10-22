import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; // ✅ fixed
import { AuthContext } from './AuthProvider';

const Login = () => {
  const { login_user } = useContext(AuthContext); // ✅ works now

  const handle_login = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    login_user(email, password)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="flex justify-center pt-20">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h1 className="font-bold text-2xl text-center">Login Your Account</h1>
        <div className="card-body">
          <form onSubmit={handle_login}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" className="input" name="email" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" className="input" name="password" placeholder="Password" />
              <div><a className="link link-hover">Forgot password?</a></div>

              <button className="btn btn-neutral mt-4">Login</button>
              <p className="text-[15px] font-semibold text-center py-4">
                Don't Have An Account?{' '}
                <Link className="text-red-500" to="/auth/register">
                  Register
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
