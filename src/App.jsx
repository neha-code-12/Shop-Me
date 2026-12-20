import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  About,
  Faq,
  Orders,
  Privacy,
  Profile,
  SignIn,
  SignUp,
  Terms,
  Home,
  Wallet,
  Cart,
} from "./pages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="sign-in" element={<SignIn />} />
        <Route path="sign-up" element={<SignUp />} />
        <Route path="/" element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="orders" element={<Orders />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="profile" element={<Profile />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
