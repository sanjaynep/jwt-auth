import { useState } from "react";
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom";
import Header from './header.jsx'
import axios from "axios";
import Form from 'react-bootstrap/Form';
import "./register.css"
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import InputGroup from "react-bootstrap/InputGroup";


export default function Login() {
    let [seepass, setseepass] = useState(false);
    const navigate = useNavigate();
    const [message, setMessage] = useState({ text: "", type: "" });

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm()

    const onSubmit = async (data) => {
        setMessage({ text: "", type: "" });
        try {
            const response = await axios.post("http://127.0.0.1:8000/api/user/login/",
                {
                    email: data.email,
                    password: data.password,
                }, {
                    headers: { "Content-Type": "application/json" },
            });
            const token = response.data.token;
            if (token && token.access) {
                localStorage.setItem("access_token", token.access);
                localStorage.setItem("refresh_token", token.refresh);
            }
            setMessage({ text: response.data.msg || "Login successful", type: "success" });

            navigate("/profile");
        }
        catch (err) {
            if (err.response && err.response.data.errors) {
                setMessage({ text: err.response.data.errors.msg, type: "" });
            }
            else {
                setMessage("Something went wrong");
            }
        }
    }


    return (
        <>
            <Header />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-7">
                        <div className="form-box">
                            <h1 className="text-center">Login</h1>

                            {message.text && (
                                <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"} mx-5`}>
                                    {message.text}
                                </div>
                            )}

                            <form className="ms-5 me-5 " onSubmit={handleSubmit(onSubmit)}>
                                {/* register your input into the hook by invoking the "register" function */}
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control type="email" {...register("email", {
                                        required: { value: true, message: "email is required" },
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Invalid email format"
                                        }
                                    })} placeholder="name@example.com" />
                                </Form.Group>

                                {errors.email && (
                                    <p className="text-danger" role="alert">{errors.email.message}</p>
                                )}


                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                                    <Form.Label>Password</Form.Label>
                                    <InputGroup>
                                        <Form.Control type={seepass ? "text" : "password"}  {...register("password", { required: { value: true, message: "password is required" }, minLength: { value: 8, message: "minimum 8 characters are required" } })} />
                                        <InputGroup.Text onClick={() => setseepass(!seepass)} style={{ cursor: "pointer" }}>
                                            {seepass ? <FaEyeSlash /> : <FaEye />}
                                        </InputGroup.Text>
                                    </InputGroup>
                                </Form.Group>

                                {errors.password && (
                                    <p className="text-danger" role="alert">{errors.password.message}</p>
                                )}

                                <button className="btn btn-primary w-100 mt-3" type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? "Submitting..." : "Login"}
                                </button>

                                <p className="mt-3 ">If you don't have an account, please <Link className="text-success"to="/register">Signup here</Link></p>
                                <p className="mt-3 text-danger">Forget your password ? <Link to="/resetpassword">Click here</Link></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
