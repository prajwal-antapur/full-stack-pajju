import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Swal from "sweetalert2";

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const loginapi = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5000/login",
        { email, password }
      )

      localStorage.setItem("token", response.data.token)

      Swal.fire(
        "Success",
        `${response.data.message} successfully login`,
        "success"
      )

      navigate("/body")

    } catch (error) {

      Swal.fire(
        "Error",
        error.message,
        "error"
      )

    }
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#667eea,#764ba2)"
      }}
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "white",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.2)",
          textAlign: "center"
        }}
      >

        <h1
          style={{
            color: "#4f46e5",
            marginBottom: "10px"
          }}
        >
          📒 Notebook App
        </h1>

        <h3
          style={{
            color: "gray",
            marginBottom: "25px"
          }}
        >
          Login Account
        </h3>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "15px"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "15px"
          }}
        />

        <button
          onClick={loginapi}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <p
          style={{
            marginTop: "20px"
          }}
        >
          Don't have an account?
          <Link
            to="/"
            style={{
              color: "#4f46e5",
              textDecoration: "none",
              fontWeight: "bold",
              marginLeft: "5px"
            }}
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login