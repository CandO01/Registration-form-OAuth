// import React, { useState } from "react";

// function Signin() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [message, setMessage] = useState("");

//   function handleChange(e) {
//     const { name, value } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);
//     setMessage("");

//     try {
//       const res = await fetch(
//         "https://registration-server-7jj9.onrender.com/signin",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(form),
//         }
//       );

//       if (!res.ok) throw new Error("Failed to fetch");
//       const data = await res.json();

//       console.log(data.message);
//       setMessage(data.message);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function handleGoogleLogin() {
//     // redirect to backend Google OAuth
//     window.location.href = "http://localhost:3446/auth/google";
//   }

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ maxWidth: "400px", margin: "2rem auto", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
//       <h1>Login page</h1>

//       {error && <p style={{ color: "red", fontSize: "1.2rem" }}>{error}</p>}
//       {message && <p style={{ color: "green", fontSize: "1.2rem" }}>{message}</p>}

//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
//         <label>Email:</label>
//         <input
//           type="email"
//           name="email"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />

//         <label>Password:</label>
//         <input
//           type="password"
//           name="password"
//           value={form.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Processing..." : "Login"}
//         </button>
//       </form>

//       <hr style={{ margin: "1rem 0" }} />
//       <button
//         onClick={handleGoogleLogin}
//         style={{
//           background: "#fff",
//           color: "#000",
//           padding: "0.5rem",
//           border: "1px solid #ccc",
//           borderRadius: "4px",
//           width: "100%",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           gap: "8px",
//           fontWeight: "500",
//         }}
//       >
//         <img
//           src="https://developers.google.com/identity/images/g-logo.png"
//           alt="Google logo"
//           style={{ width: "20px", height: "20px" }}
//         />
//         Continue with Google
//       </button>

//     </div>
//   );
// }

// export default Signin;
