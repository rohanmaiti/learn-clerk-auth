import { Route, Routes } from "react-router";
import "./App.css";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import axios from "axios";

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Header />} />
      </Routes>
    </>
  );
}

const Header = () => {
  const handle_click = async () => {
    const res = await axios.get("http://localhost:4000/get-me", {
      withCredentials: true, // 🔥 this ensures Clerk's session cookie is sent
    });
  };
  const handle_protected = async () => {
    const res = await axios.get("http://localhost:4000/protected", {
      withCredentials: true, // 🔥 this ensures Clerk's session cookie is sent
    });
  };

  return (
    <header>
      <SignedOut>
        <SignInButton />
        <h1>You are not logged in</h1>
        <button onClick={handle_protected}> protected </button>
      </SignedOut>
      <SignedIn>
        <UserButton />
        <h1>Hii user</h1>
        <button onClick={handle_click}> login get </button>
        <button onClick={handle_protected}> protected </button>
      </SignedIn>
    </header>
  );
};

export default App;
