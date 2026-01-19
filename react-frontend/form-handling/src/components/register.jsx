import { useState } from "react";
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom";
import Header from './header.jsx'
import Form from 'react-bootstrap/Form';
import "./register.css"
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import InputGroup from "react-bootstrap/InputGroup";




export default function Register() {
    const [show, setShow] = useState({ pass: false, confirm: false });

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
            const response = await axios.post("http://127.0.0.1:8000/api/user/register/",
                {
                    email: data.email,
                    full_name: data.full_name,
                    password: data.password,
                    password2: data.password2,
                    tc: data.tc,
                }, { headers: { "Content-Type": "application/json" }, });
            setMessage({ text: response.data.msg, type: "success" });
        } catch (err) {
            const errorData = err.response?.data;
            let errorMessage = "Registration failed";

            if (errorData?.errors) {
                // Get first error message from the errors object
                const errors = errorData.errors;
                if (errors.non_field_errors) {
                    errorMessage = errors.non_field_errors[0];
                } else if (errors.email) {
                    errorMessage = errors.email[0];
                } else if (errors.password) {
                    errorMessage = errors.password[0];
                } else if (errors.full_name) {
                    errorMessage = errors.full_name[0];
                } else {
                    // Get first error from any field
                    const firstField = Object.keys(errors)[0];
                    errorMessage = errors[firstField][0];
                }
            } else if (errorData?.msg) {
                errorMessage = errorData.msg;
            }

            setMessage({ text: errorMessage, type: "error" });
        }
    };


    return (
        <>
            <Header />
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-7">
                        <div className="form-box">
                            <h1 className="text-center">Register</h1>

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

                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control type="text"  {...register("full_name", { required: { value: true, message: "Username is required" }, minLength: { value: 3, message: "minimum 3 letters are required !" } })} placeholder="Username" />
                                </Form.Group>

                                {errors.full_name && (
                                    <p className="text-danger" role="alert">{errors.full_name.message}</p>
                                )}

                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                                    <Form.Label>Password</Form.Label>
                                    <InputGroup>
                                        <Form.Control type={show.pass ? "text" : "password"}  {...register("password", { required: { value: true, message: "password is required" }, minLength: { value: 8, message: "minimum 8 characters are required" } })} />
                                        <InputGroup.Text onClick={() => setShow(s => ({ ...s, pass: !s.pass }))} style={{ cursor: "pointer" }}>
                                            {show.pass ? <FaEyeSlash /> : <FaEye />}
                                        </InputGroup.Text>
                                    </InputGroup>

                                </Form.Group>

                                {errors.password && (
                                    <p className="text-danger" role="alert">{errors.password.message}</p>
                                )}

                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput4">
                                    <Form.Label>Confirm-Password</Form.Label>
                                    <InputGroup>
                                        <Form.Control type={show.confirm ? "text" : "password"} {...register("password2", {
                                            required: { value: true, message: "Confirm password is required" },
                                            validate: (value) => value === watch("password") || "Passwords do not match"
                                        })} />
                                        <InputGroup.Text onClick={() => setShow(s => ({ ...s, confirm: !s.confirm }))} style={{ cursor: "pointer" }}>
                                            {show.confirm ? <FaEyeSlash /> : <FaEye />}
                                        </InputGroup.Text>
                                    </InputGroup>
                                </Form.Group>

                                {errors.password2 && (
                                    <p className="text-danger" role="alert">{errors.password2.message}</p>
                                )}

                                <Form.Group className="mb-3">
                                    <Form.Check
                                        required
                                        label="Agree to terms and conditions"
                                        feedback="You must agree before submitting."
                                        feedbackType="invalid"
                                        {...register("tc", { required: { value: true, message: "Please verify the terms and condition " } })} aria-label="option 1"

                                    />
                                </Form.Group>
                                {errors.tc && (
                                    <p className="text-danger" role="alert">{errors.tc.message}</p>
                                )}
                                <button className="btn btn-primary w-100 mt-3" type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? "Submitting..." : "Register"}
                                </button>


                                <p className="mt-3">If you already have an account, please <Link to="/login">Login here</Link></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
