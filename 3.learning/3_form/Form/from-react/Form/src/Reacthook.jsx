


import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .test("no-admin", "Name cannot be 'admin'", (value) => value?.toLowerCase() !== "admin"),
  email: yup.string().email("Invalid email").required("Email is required"),
  age: yup
    .number()
    // .transform((value) => (isNaN(value) ? undefined : value)) // <-- important!
    .typeError("Age must be a number")
    // .positive("Age must be positive")
    // .integer("Age must be integer")
    .required("Age is required")
    .min(18, "Age must be at least 18"),
  username: yup
    .string()
    .required("Username is required")
    .test("no-admin", "Username cannot be 'admin'", (value) => value?.toLowerCase() !== "admin"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .test("no-spaces", "Password cannot contain spaces", (value) => !value?.includes(" ")),
});


function Reacthook() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema), 
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Form submitted successfully!");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>React Hook Form with Yup Validation</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" {...register("name")} />
          <p style={{ color: "red" }}>{errors.name?.message}</p>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" {...register("email")} />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>

        <div>
          <label htmlFor="age">Age</label>
          <input type="number" id="age" {...register("age")} />
          <p style={{ color: "red" }}>{errors.age?.message}</p>
        </div>

        <div>
          <label htmlFor="username">Username</label>
          <input type="text" id="username" {...register("username")} />
          <p style={{ color: "red" }}>{errors.username?.message}</p>
        </div>

        
        <div>
          <label htmlFor="password">Password</label>
          <input type="password" id="password" {...register("password")} />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default Reacthook;
