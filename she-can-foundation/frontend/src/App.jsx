import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      message: "",
    });

  const [success, setSuccess] =
    useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data =
        await response.json();

      setSuccess(data.message);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="card">
       <>
  <h1> She Can Foundation</h1>

  <p className="subtitle">
    We'd love to hear from you
  </p>
</>
        <form
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Enter Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Submit
          </button>
        </form>

        {success && (
          <p className="success">
            {success}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;