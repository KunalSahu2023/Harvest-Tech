import React, { useState } from 'react';
import './Account.css';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaAt, FaKey, FaUser } from 'react-icons/fa';
import axios from "axios";

const Register = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await axios.post("/register", { name, email, password });
            // registering does not log you in, so go to the login page instead of the dashboard
            navigate("/login", { state: { registered: true } });
        } catch (err) {
            setError(err.response?.data?.message ?? "Unable to register. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div id="account-container">
                <Link to='/' className='back'>
                    <FaArrowLeft /> Back
                </Link>
                <div className="reg-box">
                    <p className="msg">Welcome to Harvest Tech</p>
                    {error && <p className="form-error" role="alert">{error}</p>}
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <div className="input-field nameField">
                                <FaUser className='fa' />
                                <input
                                    type="text"
                                    name='name'
                                    aria-label="Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter Your Name"
                                    required />
                            </div>

                            <div className="input-field">
                                <FaAt className='fa' />
                                <input
                                    type="email"
                                    name='email'
                                    aria-label="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your Email"
                                    required />
                            </div>

                            <div className="input-field">
                                <FaKey className='fa' />
                                <input type="password"
                                    name='password'
                                    aria-label="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password (min 6 characters)"
                                    minLength={6}
                                    required />
                            </div>
                        </div>
                        <div className="btn-field">
                            <button type='submit' className="account-btn" disabled={loading}>
                                {loading ? "Registering..." : "Register"}
                            </button>
                            <p><span className="text">Already have an account?</span> <Link to="/login"> Login Here</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Register;
