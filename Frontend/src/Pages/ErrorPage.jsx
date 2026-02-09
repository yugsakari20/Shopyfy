import React from "react";

const ErrorPage = () => {
  return (
    <>
      <div className="flex items-center justify-center h-[80vh] bg-gray-100 py-100">
        <div className="flex flex-col items-center gap-5">
          <img src="/Image/error.webp" alt="" />
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-semibold text-center">Oops! Page not found</h2>
          <p className="max-w-[550px] text-center text-gray-600">
            Whoops, this is embarassing. Looks like the page you were looking
            for wasn't found.
          </p>
          <a href="" className="bg-blue-500 text-white text-[1rem] py-3 px-8 font-semibold">Back to Home</a>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
