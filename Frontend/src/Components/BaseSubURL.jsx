import React from "react";
import { useLocation } from "react-router-dom";

const BaseSubURL = ({ FormComponent }) => {

  const location = useLocation();
  return (
    <main className="flex flex-col items-center justify-center bg-white relative px-4 py-25 xl:py-50 w-full max-w-[1700px] mx-auto">

      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{location.pathname == "/forgotpassword" ? "Forgot Password" : location.pathname == "/signup" ? "Register Now" :location.pathname == "/signin" ? "My account" : null}</h1>
        <p className="text-sm text-gray-500 mt-1">
          {location.pathname == "forgotpassword" ? "Home • Reset Password" : location.pathname == "/signup" ? "Home • Register" :location.pathname == "/signin" ? "Home • My account" : null}
        </p>
      </div>

      {FormComponent && <FormComponent />}

      <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-[12%] bottom-[25%] hidden xl:flex">
        <img
          src="/Image/login-shape-4.webp"
          alt="Illustration"
          className="max-w-xs md:max-w-sm"
        />
      </div>

      <div className="items-center justify-center mb-8 md:mb-0 md:absolute right-[24%] top-[28%] hidden xl:flex">
        <img
          src="/Image/login-shape-3.webp"
          alt="Illustration"
          className="max-w-xs md:max-w-sm"
        />
      </div>

      <div className="items-center justify-center mb-8 md:mb-0 md:absolute left-[28%] bottom-[28%] hidden xl:flex">
        <img
          src="/Image/login-shape-2.webp"
          alt="Illustration"
          className="max-w-xs md:max-w-sm"
        />
      </div>
      <div className="items-center justify-center mb-8 md:mb-0 md:absolute left-[21%] top-[38%] hidden xl:flex">
        <img
          src="/Image/login-shape-1.webp"
          alt="Illustration"
          className="max-w-xs md:max-w-sm"
        />
      </div>

    </main>
  );
};

export default BaseSubURL;
