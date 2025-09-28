// "use client";
// import { useModal } from "@/context/ModalContext";
// import { useState } from "react";

// export default function BookDemoModal() {
//   const { isOpen, closeModal } = useModal();

//   const initialFormData = {
//     name: "",
//     email: "",
//     region: "",
//     role: "end-client",
//     agree: false
//   };

//   const [formData, setFormData] = useState(initialFormData);
//   const [emailError, setEmailError] = useState("");

//   const businessEmailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com"];

//   const validateEmail = (email: string) => {
//     const domain = email.split("@")[1]?.toLowerCase();
//     if (!domain) return false;
//     return !businessEmailDomains.includes(domain);
//   };

//   const handleClose = () => {
//     // reset form and errors before closing
//     setFormData(initialFormData);
//     setEmailError("");
//     closeModal();
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!validateEmail(formData.email)) {
//       setEmailError("Please use your business email address.");
//       return;
//     }

//     setEmailError("");
//     console.log("Form submitted", formData);
//     handleClose(); // closes and resets
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
//       <div className="bg-neutral-900 border border-neutral-800 text-white rounded-xl w-full max-w-lg p-6 shadow-lg relative mx-8 sm:mx-0">
        
//         {/* Close Button */}
//         <button
//           className="absolute top-3 right-3 text-neutral-500 hover:text-white"
//           onClick={handleClose}
//         >
//           ✕
//         </button>

//         {/* Title */}
//         <h2 className="text-2xl font-bold text-white mb-2">Book a Demo</h2>
//         <p className="text-neutral-600 mb-6">
//           Schedule a demo to see how you can map all your on-prem servers, cloud instances, applications, and dependencies in under 60 minutes.
//         </p>

//         {/* Form */}
//         <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Full Name *"
//             className="p-3 rounded-lg bg-neutral-800 focus:outline-emerald-600"
//             value={formData.name}
//             required
//             suppressHydrationWarning
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           />

//           <div>
//             <input
//               type="email"
//               placeholder="Business Email *"
//               className="p-3 rounded-lg bg-neutral-800 w-full focus:outline-emerald-600"
//               value={formData.email}
//               required
//               suppressHydrationWarning
//               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//             />
//             {emailError && (
//               <p className="text-red-400 text-sm mt-1">{emailError}</p>
//             )}
//           </div>

//           <select
//             className="p-3 rounded-lg bg-neutral-800 focus:outline-emerald-600"
//             value={formData.region}
//             required
//             suppressHydrationWarning
//             onChange={(e) => setFormData({ ...formData, region: e.target.value })}
//           >
//             <option value="">Select region</option>
//             <option value="us">US</option>
//             <option value="eu">EU</option>
//             <option value="apac">APAC</option>
//           </select>

//           <div className="flex items-start gap-2 text-sm text-neutral-500">
//             <input
//               type="checkbox"
//               checked={formData.agree}
//               required
//               suppressHydrationWarning
//               className="accent-emerald-500"
//               onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
//             />
//             <label>
//               I agree that the company will send me marketing communications in accordance with the{" "}
//               <a href="#" className="text-blue-300 underline">privacy policy</a>.
//             </label>
//           </div>

//           <button
//             type="submit"
//             // className="bg-gradient-to-r from-emerald-400 to-emerald-600 cursor-pointer text-white font-bold py-3 rounded-full shadow hover:opacity-90 transition"
//             className="bg-gradient-to-r from-emerald-400 to-emerald-600 cursor-pointer text-white font-semibold py-2 rounded-full shadow hover:opacity-90 transition"
//           >
//             Book a Demo
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


"use client";
import { useModal } from "@/context/ModalContext";
import { useState } from "react";
import { toast } from "sonner";   // <-- import toast / sonner

export default function BookDemoModal() {
  const { isOpen, closeModal } = useModal();

  const initialFormData = {
    name: "",
    email: "",
    region: "",
    role: "end-client",
    agree: false,
  };

  // const businessEmailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com"];

  // const validateEmail = (email: string) => {
  //   const domain = email.split("@")[1]?.toLowerCase();
  //   if (!domain) return false;
  //   return !businessEmailDomains.includes(domain);
  // };
  // ✅ Simple email regex check (only format, no domain restriction)
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.toLowerCase());
  };

  const [formData, setFormData] = useState(initialFormData);
  const [emailError, setEmailError] = useState("");

  const handleClose = () => {
    setFormData(initialFormData);
    setEmailError("");
    closeModal();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    const response = await fetch('/api/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});

if (response.ok) {
  toast.success("Form submitted!");
  handleClose();
} else {
  toast.error("Error sending email");
}
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="bg-neutral-900 border border-neutral-800 text-white rounded-xl w-full max-w-lg p-6 shadow-lg relative mx-8 sm:mx-0">
        
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-neutral-500 hover:text-white"
          onClick={handleClose}
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-2">Contact our Founder</h2>
        <p className="text-neutral-600 mb-6">
          Schedule a demo to see how you can map all your on-prem servers, cloud instances, applications, and dependencies in under 60 minutes.
        </p>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name *"
            className="p-3 rounded-lg bg-neutral-800 focus:outline-emerald-600"
            value={formData.name}
            required
            suppressHydrationWarning
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <div>
            <input
              type="email"
              placeholder="Email *"
              className="p-3 rounded-lg bg-neutral-800 w-full focus:outline-emerald-600"
              value={formData.email}
              required
              suppressHydrationWarning
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            {emailError && (
              <p className="text-red-400 text-sm mt-1">{emailError}</p>
            )}
          </div>

          <select
            className="p-3 rounded-lg bg-neutral-800 focus:outline-emerald-600"
            value={formData.region}
            required
            suppressHydrationWarning
            onChange={(e) => setFormData({ ...formData, region: e.target.value })}
          >
            <option value="">Select region</option>
            <option value="us">US</option>
            <option value="eu">EU</option>
            <option value="apac">APAC</option>
          </select>

          <div className="flex items-start gap-2 text-sm text-neutral-500">
            <input
              type="checkbox"
              checked={formData.agree}
              required
              suppressHydrationWarning
              className="accent-emerald-500"
              onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
            />
            <label>
              I agree that the company will send me marketing communications in accordance with the{" "}
              <a href="#" className="text-blue-300 underline">privacy policy</a>.
            </label>
          </div>

          <button
            type="submit"
            // className="bg-gradient-to-r from-emerald-400 to-emerald-600 cursor-pointer text-white font-bold py-3 rounded-full shadow hover:opacity-90 transition"
            className="bg-gradient-to-r from-emerald-400 to-emerald-600 cursor-pointer text-white font-semibold py-2 rounded-full shadow hover:opacity-90 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

