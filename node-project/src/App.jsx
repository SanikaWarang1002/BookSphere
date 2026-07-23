import { Routes, Route } from "react-router-dom";
import Books from "../Components/Pages/Books";
import Authors from "../Components/Pages/Authors";
import AddAuthor from "../Components/Pages/AddAuthor";
import AddBook from "../Components/Pages/AddBook";
import Auth from "../Components/Pages/Auth";
import ProtectedRoute from "../Components/Pages/ProtectedRoute";
import ResetPassword from "../Components/Pages/ResetPassword";
import ForgotPassword from "../Components/Pages/ForgotPassword";
import Dashboard from "../Components/Pages/Dashboard";

function App() {

  return (
    <Routes>

      <Route path="/" element={<Auth />} />
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      {/* <Route path="/register" element={<Register/>}/> */}
      <Route path="/dashboard" element={<Dashboard/>}/>

      <Route path="/books" element={
        <ProtectedRoute>
          <Books />
        </ProtectedRoute>
      }/>

      <Route path="/authors" element={
        <ProtectedRoute>
          <Authors />
        </ProtectedRoute>
      }/>

      <Route path="/add-author" element={
        <ProtectedRoute>
          <AddAuthor />
        </ProtectedRoute>
      }/>

      <Route path="/add-book" element={
        <ProtectedRoute>
          <AddBook />
        </ProtectedRoute>
      }/>

    </Routes>
  );
}

export default App;