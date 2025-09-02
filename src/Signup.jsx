import React, { useState } from "react";
import './Signup.css'
function Signup() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [isSignup, setIsSignup] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage("");

    try {
      const endpoint = isSignup ? "/signup" : "/signin";

      const res = await fetch(`https://registration-server-7jj9.onrender.com${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");

      setMessage(data.message || (isSignup ? "Signup successful" : "Signin successful"));
      console.log("✅ Response:", data);
    } catch (err) {
      setError(err.message);
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleLogin() {
    // redirect to backend OAuth route
    window.location.href = "https://registration-server-7jj9.onrender.com/auth/google";
  }

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h1>{isSignup ? "Signup" : "Signin"}</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {isSignup && (
          <>
            <label>Name:</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required />

            <label>Phone:</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
          </>
        )}

        <label>Email:</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Password:</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        {isSignup && (
          <>
            <label>Confirm Password:</label>
            <input type="password" name="confirm" value={form.confirm} onChange={handleChange} required />
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : isSignup ? "Sign up" : "Sign in"}
        </button>
      </form>

      <hr style={{ margin: "1rem 0" }} />

      <button
        onClick={handleGoogleLogin}
        style={{
          background: "#fff",
          color: "#000",
          padding: "0.5rem",
          border: "1px solid #ccc",
          borderRadius: "4px",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          fontWeight: "500",
        }}
      >
        <img
          src="https://developers.google.com/identity/images/g-logo.png"
          alt="Google logo"
          style={{ width: "20px", height: "20px" }}
        />
        Continue with Google
      </button>
      <hr style={{ margin: "1rem 0" }} />

      <p style={{ marginTop: "1rem" }}>
        {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
        <button onClick={() => setIsSignup(!isSignup)} style={{ color: "blue", background: "none", border: "none", cursor: "pointer" }}>
          {isSignup ? "Sign in" : "Sign up"}
        </button>
      </p>
    </div>
  );
}

export default Signup;



















// import React, { useState } from 'react'

// function Signup() {
//   const [form, setForm] = useState({
//     name: '',
//     phone: '',
//     email: '',
//     password: '',
//     confirm: ''
//   })
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   function handleChange(e){
//     const {name, value} = e.target
//     setForm(prev=>({
//       ...prev,
//       [name]: value
//     }))
//   }
//   async function handleSubmit(e){
//     e.preventDefault();
//     setLoading(true)
//     try {
//       const res = await fetch('https://registration-server-7jj9.onrender.com/signup', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(form)
//       });
      
//       const data = await res.json();
//       if(!res.ok) throw new Error(data.message || 'Failed to fetch');
//       console.log(data)
//       setMessage(data.message)
//       console.log(data.message)

//     } catch (err) {
//       setError(err.message)
//       console.error(err.message)
//     }finally{
//       setLoading(false)
//     }
//   }
//   if(loading) return <p>Loading...</p>

//   return (
//     <div>
//       <h1>Application Form</h1>
//       {error && <p style={{color: 'red', fontSize: '1.2rem'}}>{error}</p>}
//       {message && <p style={{color: 'green', fontSize: '1.2rem'}}>{message}</p>}
//     <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '4px'}}>
//       <label htmlFor="name">Name:</label>
//       <input 
//         type="text"
//         name='name'
//         value={form.name}
//         onChange={handleChange}
//         required
//         />
//       <label htmlFor="email">Phone:</label>
//       <input 
//         type="tel"
//         name='phone'
//         value={form.phone}
//         onChange={handleChange}
//         required
//         />
//       <label htmlFor="email">Email:</label>
//       <input 
//         type="email"
//         name='email'
//         value={form.email}
//         onChange={handleChange}
//         required
//         />
//       <label htmlFor="password">Password:</label>
//       <input 
//         type="password"
//         name='password'
//         value={form.password}
//         onChange={handleChange}
//         required
//         />
//       <label htmlFor="confirm">Confirm:</label>
//       <input 
//         type="password"
//         name='confirm'
//         value={form.confirm}
//         onChange={handleChange}
//         required
//         />
//       <button style={{alignSelf: 'center'}}>{loading ? 'Signing up' : 'Sign up'}</button>
//     </form>
//   </div>
//   )
// }

// export default Signup