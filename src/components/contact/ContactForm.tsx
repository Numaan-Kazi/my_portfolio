import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import contact from "@/data/contact.json";
import { toast } from "sonner";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
] as const;

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      toast.success("Message sent successfully! I'll get back to you soon.");
      setStatus("Message sent successfully! I'll get back to you soon.");
      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Unable to send your message. Please try again.");
      setStatus("Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {fields.map(({ name, label, type }) => (
        <label key={name} className="block text-sm font-medium">
          {label} *
          <input
            {...register(name, {
              required: `${label} is required`,
              ...(name === "email" && {
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email address",
                },
              }),
            })}
            type={type}
            className={inputClass}
          />
          {errors[name] && (
            <span className="mt-1 block text-xs text-red-500">
              {errors[name]?.message}
            </span>
          )}
        </label>
      ))}

      <label className="block text-sm font-medium">
        Message *
        <textarea
          {...register("message", {
            required: "Message is required",
          })}
          rows={5}
          className={inputClass}
        />
        {errors.message && (
          <span className="mt-1 block text-xs text-red-500">
            {errors.message.message}
          </span>
        )}
      </label>

      <button
        type="submit"
        disabled={loading}
        className="btn-gradient w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} />
        {loading ? "Sending..." : contact.formButton}
      </button>

      {status && (
        <p
          role="status"
          className={`text-center text-xs ${
            status.startsWith("Message sent")
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {status}
        </p>
      )}

      <p className="text-center text-xs text-muted">{contact.responseTime}</p>
    </form>
  );
}

// import { useForm } from "react-hook-form";
// import { Send } from "lucide-react";
// import contact from "@/data/contact.json";

// interface FormValues {
//   name: string;
//   email: string;
//   subject: string;
//   message: string;
// }

// const fields = [
//   { name: "name", label: "Name", type: "text" },
//   { name: "email", label: "Email", type: "email" },
//   { name: "subject", label: "Subject", type: "text" },
// ] as const;

// const inputClass =
//   "mt-1.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

// export default function ContactForm() {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<FormValues>();

//   const onSubmit = (data: any) => {
//     console.log(data, "data");
//     reset();
//   };
//   // const onSubmit = ({ name, email, subject, message }: FormValues) => {
//   //   const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
//   //   window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
//   //   reset();
//   // };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
//       {fields.map(({ name, label, type }) => (
//         <label key={name} className="block text-sm font-medium">
//           {label} *
//           <input
//             {...register(name, { required: `${label} is required` })}
//             type={type}
//             className={inputClass}
//           />
//           {errors[name] && (
//             <span className="mt-1 block text-xs text-red-500">
//               {errors[name]?.message}
//             </span>
//           )}
//         </label>
//       ))}
//       <label className="block text-sm font-medium">
//         Message *
//         <textarea {...register("message")} rows={5} className={inputClass} />
//         {errors.message && (
//           <span className="mt-1 block text-xs text-red-500">
//             {errors.message.message}
//           </span>
//         )}
//       </label>
//       <button type="submit" className="btn-gradient w-full justify-center">
//         <Send size={16} /> {contact.formButton}
//       </button>
//       <p className="text-center text-xs text-muted">{contact.responseTime}</p>
//     </form>
//   );
// }

// // import type { FormEvent } from "react";
// // import { Send } from "lucide-react";
// // import contact from "@/data/contact.json";

// // const fields = [
// //   { name: "name", label: "Name", type: "text" },
// //   { name: "email", label: "Email", type: "email" },
// //   { name: "subject", label: "Subject", type: "text" },
// // ] as const;

// // const inputClass =
// //   "mt-1.5 w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

// // export default function ContactForm() {
// //   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();
// //     const data = new FormData(e.currentTarget);
// //     const subject = encodeURIComponent(String(data.get("subject")));
// //     const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
// //     window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
// //   };

// //   return (
// //     <form onSubmit={handleSubmit} className="space-y-4">
// //       {fields.map(({ name, label, type }) => (
// //         <label key={name} className="block text-sm font-medium">
// //           {label} *
// //           <input name={name} type={type} required className={inputClass} />
// //         </label>
// //       ))}
// //       <label className="block text-sm font-medium">
// //         Message *
// //         <textarea name="message" rows={5} required className={inputClass} />
// //       </label>
// //       <button type="submit" className="btn-gradient w-full justify-center">
// //         <Send size={16} /> {contact.formButton}
// //       </button>
// //       <p className="text-center text-xs text-muted">{contact.responseTime}</p>
// //     </form>
// //   );
// // }
