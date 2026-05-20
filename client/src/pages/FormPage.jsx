import { useState } from "react";

const initial = { name: "", email: "", age: "", password: "", confirm: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  else if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters";

  if (!values.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email";

  if (!values.age) errors.age = "Age is required";
  else if (Number.isNaN(Number(values.age))) errors.age = "Age must be a number";
  else if (Number(values.age) < 13) errors.age = "Must be 13 or older";

  if (!values.password) errors.password = "Password is required";
  else if (values.password.length < 8) errors.password = "Password must be at least 8 characters";

  if (values.confirm !== values.password) errors.confirm = "Passwords do not match";

  return errors;
}

export default function FormPage() {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleBlur(e) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, age: true, password: true, confirm: true });
    if (!isValid) return;
    setSubmitted({ ...values, password: "•".repeat(values.password.length) });
    setValues(initial);
    setTouched({});
  }

  function showError(field) {
    return touched[field] && errors[field];
  }

  return (
    <div className="card">
      <h2>Module 1 — Form with validation</h2>
      <p className="muted">Client-side validation runs on every change; errors only display after the field is blurred or submit is attempted.</p>

      {submitted && (
        <div className="success-banner">
          Submitted: {submitted.name} ({submitted.email}), age {submitted.age}, password {submitted.password}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} />
          {showError("name") && <div className="error">{errors.name}</div>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} />
          {showError("email") && <div className="error">{errors.email}</div>}
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <input id="age" name="age" value={values.age} onChange={handleChange} onBlur={handleBlur} />
          {showError("age") && <div className="error">{errors.age}</div>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} />
          {showError("password") && <div className="error">{errors.password}</div>}
        </div>

        <div className="field">
          <label htmlFor="confirm">Confirm password</label>
          <input id="confirm" name="confirm" type="password" value={values.confirm} onChange={handleChange} onBlur={handleBlur} />
          {showError("confirm") && <div className="error">{errors.confirm}</div>}
        </div>

        <button type="submit" disabled={!isValid}>Submit</button>
      </form>
    </div>
  );
}
