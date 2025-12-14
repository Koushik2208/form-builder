import Link from "next/link";
import React from "react";

const App = () => {
  return (
    <div className="flex flex-col justify-center items-center w-screen h-screen">
      <Link href="/bug-report">Bug Report</Link>
      <Link href="/user-registration">User Registration</Link>
      <Link href="/product-feedback">Product Feedback</Link>
    </div>
  );
};

export default App;
