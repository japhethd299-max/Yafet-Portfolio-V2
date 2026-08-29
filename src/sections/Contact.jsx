import { useState } from "react";
import { Lock, Mail, Github, Linkedin, Send, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { palette, fontMono } from "../theme";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const inputStyle = {
  background: palette.panel2,
  border: `1px solid ${palette.line}`,
  color: palette.text,
  fontFamily: fontMono,
  fontSize: "0.9rem",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong sending your message.");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Try again in a moment.");
    }
  };

  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading index="05" title="contact.sh" />
      <Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Form -> Gmail via /api/contact */}
          <div className="rounded-lg p-8" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div className="flex items-start gap-3 mb-6">
              <Send size={18} style={{ color: palette.amber }} className="mt-1" />
              <div>
                <p style={{ color: palette.text }} className="mb-1 font-medium">Send a message</p>
                <p style={{ color: palette.muted }} className="text-sm">
                  This goes straight to my inbox.
                </p>
              </div>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block mb-1.5 text-xs" style={{ fontFamily: fontMono, color: palette.muted }}>NAME</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Jane Doe"
                  className="w-full px-3 py-2.5 rounded outline-none"
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs" style={{ fontFamily: fontMono, color: palette.muted }}>EMAIL</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="jane@example.com"
                  className="w-full px-3 py-2.5 rounded outline-none"
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block mb-1.5 text-xs" style={{ fontFamily: fontMono, color: palette.muted }}>MESSAGE</label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  placeholder="Let's talk about..."
                  className="w-full px-3 py-2.5 rounded outline-none resize-none"
                  style={inputStyle}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded font-medium transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
                style={{ background: palette.amber, color: "#0B0F14", fontFamily: fontMono, fontSize: "0.9rem" }}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send message
                  </>
                )}
              </button>

              {status === "success" && (
                <div
                  className="flex items-center gap-2 px-3 py-2.5 rounded text-sm"
                  style={{ color: palette.green, background: `${palette.green}14`, border: `1px solid ${palette.green}55`, fontFamily: fontMono }}
                >
                  <CheckCircle2 size={16} /> Message sent — I'll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div
                  className="flex items-center gap-2 px-3 py-2.5 rounded text-sm"
                  style={{ color: palette.red, background: `${palette.red}14`, border: `1px solid ${palette.red}55`, fontFamily: fontMono }}
                >
                  <XCircle size={16} /> {errorMsg}
                </div>
              )}
            </form>
          </div>

          {/* Direct links */}
          <div className="rounded-lg p-8 flex flex-col justify-between" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div>
              <div className="flex items-start gap-3 mb-6">
                <Lock size={18} style={{ color: palette.amber }} className="mt-1" />
                <div>
                  <p style={{ color: palette.text }} className="mb-1 font-medium">Let's connect</p>
                  <p style={{ color: palette.muted }} className="text-sm">
                    Open to internships, CTF teams, and security-focused collaborations.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:JaphethD299@gmail.com"
                  className="flex items-center gap-2 px-4 py-3 rounded transition-transform hover:-translate-y-0.5"
                  style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
                >
                  <Mail size={16} style={{ color: palette.amber }} /> Email
                </a>
                <a
                  href="https://github.com/japhethd299-max"
                  className="flex items-center gap-2 px-4 py-3 rounded transition-transform hover:-translate-y-0.5"
                  style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
                >
                  <Github size={16} style={{ color: palette.amber }} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/japhethd299"
                  className="flex items-center gap-2 px-4 py-3 rounded transition-transform hover:-translate-y-0.5"
                  style={{ border: `1px solid ${palette.line}`, fontFamily: fontMono, fontSize: "0.85rem" }}
                >
                  <Linkedin size={16} style={{ color: palette.amber }} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
