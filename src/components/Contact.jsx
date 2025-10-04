// import React from "react";
// import { useState } from "react";

// const Contact = () => {
//     const [Message,setMessage] = useState("");
//     function submitHandler(){
//         setMessage("Your Responce has been recorded, will contact soon..");
//     }
//   return (
//     <section
//       id="contact"
//       className="min-h-screen flex flex-col items-center justify-center px-4 py-5"
//     >
//       <div className="max-w-4xl w-full text-center mb-10">
//         <h2 className="text-4xl font-bold text-gray-300 mb-4">
//           Get in <span className="text-blue-600">Touch</span>
//         </h2>
//         <p className="text-gray-400 font-sans">
//           I’d love to hear from you! Whether you have a question, want to
//           collaborate on a project, or just want to say hi — feel free to reach
//           out.
//         </p>
//       </div>

//       {/* Contact Info */}
//       <div className="grid md:grid-cols-3 gap-8 w-full max-w-4xl text-center mb-10">
//         <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
//           <h3 className="text-xl text-white font-semibold mb-2">📧 Email</h3>
//           <p className="text-gray-200">aditya154919@gmail.com</p>
//         </div>
//         <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
//           <h3 className="text-xl text-white text-nowrap font-semibold mb-2">📞 Phone</h3>
//           <p className="text-gray-200">+91 7070397841</p>
//         </div>
//         <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
//           <h3 className="text-xl text-white font-semibold mb-2">📍 Location</h3>
//           <p className="text-gray-200">Bihar, India</p>
//         </div>
//       </div>

//       {/* Contact Form */}
//       <form
//         className="w-full max-w-3xl bg-gray-800 shadow-md rounded-2xl p-8"
//         onSubmit={(e) => e.preventDefault()}
//       >
//         <div className="grid md:grid-cols-2 gap-6 mb-6">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full p-2 border bg-gray-300 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
//             required
//           />
//           <input
//             type="email"
//             placeholder="Your Email"
            
//             className="w-full p-3 border bg-gray-300 border-gray-500 rounded-xl focus:outline-none focus:border-blue-500"
//             required
//           />
//         </div>
//         <textarea
//           placeholder="Your Message"
//           rows="5"
//           className="w-full p-3 border bg-gray-300 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 mb-6"
//           required
//         ></textarea>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition"
//           onSubmit={submitHandler}
//         >
//           Send Message
//         </button>
//         <p>{Message}</p>
//       </form>

//       <p className="mt-8 text-gray-500 text-sm">
//         © {new Date().getFullYear()} Aditya Kumar. All rights reserved.
//       </p>
//     </section>
//   );
// };

// export default Contact;




import React, { useState } from "react";

const Contact = () => {
  const [Message, setMessage] = useState("");

  function submitHandler(e) {
    e.preventDefault();
    setMessage("Your Response has been recorded, will contact soon..");
  }

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-5"
    >
      <div className="max-w-4xl w-full text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-300 mb-4">
          Get in <span className="text-blue-600">Touch</span>
        </h2>
        <p className="text-gray-400 font-sans">
          I’d love to hear from you! Whether you have a question, want to
          collaborate on a project, or just want to say hi — feel free to reach
          out.
        </p>
      </div>

      {/* Contact Info */}
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-center mb-10">
        <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
          <h3 className="text-xl text-white font-semibold mb-2">📧 Email</h3>
          <p className="text-gray-200 break-words">aditya154919@gmail.com</p>
        </div>
        <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
          <h3 className="text-xl text-white text-nowrap font-semibold mb-2">
            📞 Phone
          </h3>
          <p className="text-gray-200">+91 7070397841</p>
        </div>
        <div className="p-6 bg-gray-800 shadow-md rounded-2xl hover:shadow-lg transition">
          <h3 className="text-xl text-white font-semibold mb-2">📍 Location</h3>
          <p className="text-gray-200">Bihar, India</p>
        </div>
      </div>

      {/* Contact Form */}
      <form
        className="w-full max-w-3xl bg-gray-800 shadow-md rounded-2xl p-6 sm:p-8"
        onSubmit={submitHandler}
      >
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border bg-gray-300 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border bg-gray-300 border-gray-500 rounded-xl focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-3 border bg-gray-300 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 mb-6"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Send Message
        </button>

        {/* Message Display */}
        {Message && (
          <p className="text-green-400 mt-4 text-center font-medium">{Message}</p>
        )}
      </form>

      <p className="mt-8 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Aditya Kumar. All rights reserved.
      </p>
    </section>
  );
};

export default Contact;
