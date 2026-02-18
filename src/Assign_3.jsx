import React from "react";
import { useFormik } from "formik";

function App() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },

    validate: (values) => {
      const errors = {};

      
      if (!values.email) {
        errors.email = "field required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
      ) {
        errors.email = "username should be an email";
      }

    
      if (!values.password) {
        errors.password = "field required";
      }

      return errors;
    },

    onSubmit: (values) => {
      alert("Login Successful");
      console.log(values);
    }
  });

  return (
    <div style={{ marginLeft: "40px", marginTop: "30px" }}>
      <h3>
        The app is ready! You can proceed with the task instructions. TODO:
        build your form here.
      </h3>

      <form onSubmit={formik.handleSubmit}>
        
        <div>
          <label>Email</label>
          <br />
          <input
            type="text"
            name="email"
            onChange={formik.handleChange}
            value={formik.values.email}
          />
          {formik.errors.email && (
            <div style={{ color: "red" }}>{formik.errors.email}</div>
          )}
        </div>

        <br />

        
        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            name="password"
            onChange={formik.handleChange}
            value={formik.values.password}
          />
          {formik.errors.password && (
            <div style={{ color: "red" }}>{formik.errors.password}</div>
          )}
        </div>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
