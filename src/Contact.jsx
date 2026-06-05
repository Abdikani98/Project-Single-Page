
// ✅ SAX: Waxaa laga dhigay hal dhibic (.) sababtoo ah 'src' ayaad joogtaa
import { useState } from "react";
import { SectionTitle } from "./components/SectionTitle";
import { Button } from "./components/Button";

export const Contact = () => {
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-16 max-w-3xl mx-auto px-4">
      <SectionTitle
        title="Need Any Help?"
        subtitle="Drop us a line and our technical agents will reply within 2 hours"
      />

      {showAlert && (
        <div className="mb-4 rounded-xl border border-green-500 bg-green-100 px-4 py-3 text-green-700 font-medium">
          Sent Successfully!
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              required
              placeholder="John Doe"
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="john@example.com"
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2"
          >
            Your Message
          </label>
          <textarea
            id="message"
            rows="4"
            required
            placeholder="How can we help you?"
            className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent dark:text-white outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all"
          ></textarea>
        </div>

        <Button
          variant="primary"
          type="submit"
          className="w-full py-3.5 shadow-md shadow-blue-500/10"
         

          onClick={() => setShowAlert(true)}
          
         >

          Send Message
        </Button>
      </form>
    </section>
  );
};

export default Contact;

