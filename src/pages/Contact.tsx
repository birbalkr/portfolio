
import { useState } from "react";
import emailjs from '@emailjs/browser';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { BiLogoGithub, BiLogoLinkedin } from "react-icons/bi";

function Contact() {
  // const form = useRef();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );
      console.log("SUCCESS!");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log("FAILED...", error);
    }
  };

  return (
    <section className="min-h-screen bg-background px-6 pt-10 text-foreground">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="py-20">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-lime-600">
            GET IN TOUCH
          </p>

          <h1 className="font-serif text-5xl leading-tight sm:text-7xl">
            Let's start a
            <br />
            <span className="text-lime-500">conversation.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-gray-500">
            Have a project idea, a job opportunity, or just want to
            connect? I'd love to hear from you. Feel free to send me
            a message.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-10 pb-24 lg:grid-cols-5">

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="font-serif text-3xl">Send me a message.</h2>
              <p className="mt-2 text-sm text-gray-500">
                Fill out the form and let's talk.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Your Name
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-black/15 bg-transparent px-5 py-4 outline-none transition placeholder:text-gray-400 focus:border-lime-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Your Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-black/15 bg-transparent px-5 py-4 outline-none transition placeholder:text-gray-400 focus:border-lime-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject
                </label>
                <input
                  required
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-xl border border-black/15 bg-transparent px-5 py-4 outline-none transition placeholder:text-gray-400 focus:border-lime-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-xl border border-black/15 bg-transparent px-5 py-4 outline-none transition placeholder:text-gray-400 focus:border-lime-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-medium transition hover:opacity-80"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#0D1915] p-8 text-white sm:p-10">

              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-lime-400">
                  CONTACT INFORMATION
                </p>

                <h2 className="mt-7 font-serif text-4xl leading-tight">
                  Let's make
                  <br />
                  something
                  <br />
                  <span className="text-lime-400">great together.</span>
                </h2>

                <p className="mt-6 leading-7 text-gray-400">
                  I'm open to junior developer roles, collaborations,
                  and interesting projects. My inbox is always open.
                </p>
              </div>

              <div className="mt-14 space-y-7">

                <a
                  href="mailto:birbalkr1435@gmail.com"
                  className="group flex items-center gap-4"
                >
                  <div className="rounded-xl bg-white/10 p-3">
                    <Mail className="text-lime-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">EMAIL ME</p>
                    <p className="mt-1 text-sm transition group-hover:text-lime-400">
                      birbalkr1435@gmail.com
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto text-gray-400" size={18} />
                </a>

                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-white/10 p-3">
                    <MapPin className="text-lime-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">LOCATION</p>
                    <p className="mt-1 text-sm">Gaya, Bihar, India</p>
                  </div>
                </div>

              </div>

              <div className="mt-14 border-t border-white/10 pt-7">
                <p className="mb-5 text-xs tracking-widest text-gray-400">
                  FIND ME ON
                </p>

                <div className="flex gap-4">
                  <a
                    href="https://github.com/birbalkr"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="rounded-full border border-white/20 p-3 transition hover:bg-accent hover:text-black"
                  >
                    <BiLogoGithub size={19} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/birbal-kumar-697381260"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-full border border-white/20 p-3 transition hover:bg-accent hover:text-black"
                  >
                    <BiLogoLinkedin size={19} />
                  </a>

                  <a
                    href="mailto:birbalkr1435@gmail.com"
                    aria-label="Email"
                    className="rounded-full border border-white/20 p-3 transition hover:bg-accent hover:text-black"
                  >
                    <Mail size={19} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
