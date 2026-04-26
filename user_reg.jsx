import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './styles/user_reg.css';

const UserReg = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    cpassword: '',
    gender: 'Male',
    address: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  // redirect if already logged in
  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);


  const handleChange = (e) => {

    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

  };


  const validateRegister = async (e) => {

    e.preventDefault();
    setError('');

    const { name, email, phone, password, cpassword, address } = formData;

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const phonePattern = /^[0-9]{10}$/;

    if (name.trim() === "") {
      setError("Enter your name");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setError("Enter valid email");
      return;
    }

    if (!phonePattern.test(phone.trim())) {
      setError("Phone must be 10 digits");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== cpassword) {
      setError("Passwords do not match");
      return;
    }

    if (address.trim().length < 10) {
      setError("Address must be at least 10 characters");
      return;
    }


    // send data to backend
    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
            gender: formData.gender,
            address: address.trim()
          }),

        }
      );

      const data = await response.json();


      if (data.success) {

        alert("Registration Successful");

        navigate("/login");

      }
      else {

        setError(data.message);

      }

    }
    catch (err) {

      console.log(err);

      setError(
        "Error connecting to server"
      );

    }

    setLoading(false);

  };


  return (

    <div className="reg-body">

      <div className="reg-container">

        <h2>User Registration</h2>


        <form onSubmit={validateRegister}>


          <label>Full Name</label>

          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
          />


          <label>Email</label>

          <input
            type="text"
            id="email"
            value={formData.email}
            onChange={handleChange}
          />


          <label>Phone Number</label>

          <input
            type="text"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
          />


          <label>Password</label>

          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
          />


          <label>Confirm Password</label>

          <input
            type="password"
            id="cpassword"
            value={formData.cpassword}
            onChange={handleChange}
          />


          <label>Gender</label>

          <select
            id="gender"
            value={formData.gender}
            onChange={handleChange}
          >

            <option>Male</option>
            <option>Female</option>
            <option>Other</option>

          </select>


          <label>Address</label>

          <textarea
            id="address"
            rows="3"
            value={formData.address}
            onChange={handleChange}
          ></textarea>



          {
            error &&
            <div className="error-message">
              {error}
            </div>
          }


          <br/><br/>


          <button
            type="submit"
            disabled={loading}
          >

            {
              loading
              ?
              "Registering..."
              :
              "Register"
            }

          </button>


        </form>


        <br/>


        <center>

          <Link to="/login">

            Already have account? Login

          </Link>

        </center>


      </div>

    </div>

  );

};

export default UserReg;