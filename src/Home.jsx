// Home.jsx
import { Link } from "react-router-dom";


export default function Home() {
  return (
    <div style={{ padding: 32 }}>
      <h1>HOME PAGE ✅</h1>
      <p>You made it here after login.</p>

      <div style={{ marginTop: 16 }}>
        <Link to="/">← Back to Login</Link>
      </div>
    </div>
  );
}
