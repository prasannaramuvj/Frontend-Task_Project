import { useState } from "react";

function Forms() {
  const initialValue = {
    name: "",
    age: "",
    phonenumber: "",
  };

  const [input, setInput] = useState(initialValue);
  const [error, setError] = useState({});

  // Object mapping of validators
  const validators = {
    name: (value) => (!value.trim() ? "Name is required" : ""),
    age: (value) => (!value || value < 18 ? "Age must be at least 18" : ""),
    phonenumber: (value) =>
      !value.trim()
        ? "Phone number is required"
        : !/^\d{10}$/.test(value.trim())
        ? "Phone number must be 10 digits"
        : "",
  };

  const validateField = (name, value) => {
    return validators[name] ? validators[name](value) : "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({ ...prev, [name]: value }));

    // Live validation
    setError((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields before submit
    const validation = {};
    Object.keys(input).forEach((key) => {
      const err = validateField(key, input[key]);
      if (err) validation[key] = err;
    });

    setError(validation);

    if (Object.keys(validation).length === 0) {
      alert("Form submitted successfully!");
      setInput(initialValue);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input name="name" value={input.name} onChange={handleChange} />
        {error.name && <p style={{ color: "red" }}>{error.name}</p>}
      </div>

      <div>
        <label>Age:</label>
        <input type="number" name="age" value={input.age} onChange={handleChange} />
        {error.age && <p style={{ color: "red" }}>{error.age}</p>}
      </div>

      <div>
        <label>Phone Number:</label>
        <input name="phonenumber" value={input.phonenumber} onChange={handleChange} />
        {error.phonenumber && <p style={{ color: "red" }}>{error.phonenumber}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Forms;
