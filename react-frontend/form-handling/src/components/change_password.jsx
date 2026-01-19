import { useState } from "react";
import { useForm } from "react-hook-form";
import Form from 'react-bootstrap/Form';
import axios from 'axios';
import "./register.css";
import DAshboard from "./profile.jsx";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import InputGroup from "react-bootstrap/InputGroup";

export default function Changepassword() {
  const [show, setShow] = useState({ old: false, newP: false, confirm: false });
  const navigate = useNavigate();
  const { register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();
  const [message, setMessage] = useState({ text: "", type: "" });

  const onSubmit = async (data) => {
    setMessage({ text: "", type: "" });
    try {
      // Build payload and include access token in Authorization header
      const access = localStorage.getItem("access_token");
      const payload = {
        old_password: data.old_password,
        new_password: data.new_password,
        confirm_password: data.confirm_password,
      };
      const config = {
        headers: {
          "Content-Type": "application/json",
          ...(access ? { Authorization: `Bearer ${access}` } : {}),
        },
      };

      const response = await axios.post("http://127.0.0.1:8000/api/user/change_password/", payload, config);

      setMessage({ text: response.data.msg || "Password changed successfully", type: "success" });
      navigate("/login")
    } catch (err) {
      console.error('Change password error response:', err?.response?.data || err);
      const errData = err?.response?.data;
      let text = "Something went wrong";
      if (errData) {
        if (errData.errors) {
          const errors = errData.errors;
          if (typeof errors === "string") text = errors;
          else if (Array.isArray(errors)) text = errors.join(', ');
          else if (typeof errors === 'object') {
            const first = Object.values(errors)[0];
            if (Array.isArray(first)) text = first[0];
            else if (typeof first === 'string') text = first;
            else text = JSON.stringify(errors);
          } else text = String(errors);
        } else if (errData.msg) {
          text = errData.msg;
        } else {
          text = JSON.stringify(errData);
        }
      }
      setMessage({ text, type: "error" });
    }
  }

  return (
    <>
      <DAshboard />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-7">
            <div className="form-box">
              <h1 className="text-center">Change Password</h1>

              {message.text && (
                <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"} mx-5`}>
                  {message.text}
                </div>
              )}

              <form className="ms-5 me-5" onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3" controlId="oldPassword">
                  <Form.Label>Old Password</Form.Label>
                  <InputGroup>
                    <Form.Control type={show.old ? "text" : "password"}  {...register("old_password", { required: { value: true, message: "Old password is required" } })} />
                    <InputGroup.Text onClick={() => setShow(s => ({ ...s, old: !s.old }))} style={{ cursor: "pointer" }}>
                      {show.old ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>

                {errors.old_password && (
                  <p className="text-danger" role="alert">{errors.old_password.message}</p>
                )}

                <Form.Group className="mb-3" controlId="newPassword">
                  <Form.Label>New Password</Form.Label>
                  <InputGroup>
                    <Form.Control type={show.newP ? "text" : "password"} {...register("new_password", { required: { value: true, message: "New password is required" }, minLength: { value: 8, message: "Minimum 8 characters" } })} />
                    <InputGroup.Text onClick={() => setShow(s => ({ ...s, newP: !s.newP }))} style={{ cursor: "pointer" }}>
                      {show.newP ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>

                {errors.new_password && (
                  <p className="text-danger" role="alert">{errors.new_password.message}</p>
                )}

                <Form.Group className="mb-3" controlId="confirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <InputGroup>
                    <Form.Control type={show.confirm ? "text" : "password"} {...register("confirm_password", { required: { value: true, message: "Please confirm your password" } })} />
                    <InputGroup.Text onClick={() => setShow(s => ({ ...s, confirm: !s.confirm }))} style={{ cursor: "pointer" }}>
                      {show.confirm ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>

                {errors.confirm_password && (
                  <p className="text-danger" role="alert">{errors.confirm_password.message}</p>
                )}

                <button className="btn btn-primary w-100 mt-3" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Change Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}