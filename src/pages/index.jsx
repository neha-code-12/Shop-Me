// // export {default as SignIn} from "./sign-in"
// export { default as SignUp } from "./sign-up";
// export { default as Home } from "./home";
// export { default as Cart } from "./cart";
// export { default as Orders } from "./orders";
// export { default as Wallet } from "./wallet";
// export { default as Profile } from "./profile";
// export { default as About } from "./about";
// export { default as Faq } from "./faq";
// export { default as Privacy } from "./privacy";
// export { default as Terms } from "./terms";

import { lazy, Suspense } from "react";
import { CircularProgress } from "../componenets";


const LazySignIn = lazy(() => import("./sign-in"));
const LazySignUp = lazy(() => import("./sign-up"));
const LazyHome = lazy(() => import("./home"));
const LazyCart = lazy(() => import("./cart"));
const LazyOrders = lazy(() => import("./orders"));
const LazyWallet = lazy(() => import("./wallet"));
const LazyProfile = lazy(() => import("./profile"));
const LazyAbout = lazy(() => import("./about"));
const LazyFaq = lazy(() => import("./faq"));
const LazyPrivacy = lazy(() => import("./privacy"));
const LazyTerms = lazy(() => import("./terms"));

export const SignIn = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignIn {...props} />
  </Suspense>
);

export const SignUp = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazySignUp {...props} />
  </Suspense>
);

export const Home = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyHome {...props} />
  </Suspense>
);

export const Cart = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyCart {...props} />
  </Suspense>
);

export const Orders = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyOrders {...props} />
  </Suspense>
);

export const Wallet = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyWallet {...props} />
  </Suspense>
);

export const Profile = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyProfile {...props} />
  </Suspense>
);

export const About = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyAbout {...props} />
  </Suspense>
);

export const Faq = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyFaq {...props} />
  </Suspense>
);

export const Privacy = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyPrivacy {...props} />
  </Suspense>
);

export const Terms = (props) => (
  <Suspense fallback={<CircularProgress />}>
    <LazyTerms {...props} />
  </Suspense>
);
