import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "../Reveal";
import { TID } from "../../lib/testIds";

const EASE = [0.16, 1, 0.3, 1];

const Field = ({ id, label, type = "text", value, onChange, multiline, testId, required }) => {
    return (
        <label className="block group">
            <span className="eyebrow block mb-3 text-ivory-muted group-focus-within:text-ivory transition-colors">
                {label}
            </span>
            {multiline ? (
                <textarea
                    id={id}
                    data-testid={testId}
                    required={required}
                    rows={4}
                    value={value}
                    onChange={onChange}
                    className="w-full resize-none bg-transparent border-b border-white/15 pb-4 text-ivory text-[1.05rem] placeholder:text-ivory-muted/40 focus:outline-none focus:border-ivory transition-colors"
                    placeholder="Tell me about the project, the brief, the dream…"
                />
            ) : (
                <input
                    id={id}
                    data-testid={testId}
                    required={required}
                    type={type}
                    value={value}
                    onChange={onChange}
                    className="w-full bg-transparent border-b border-white/15 pb-4 text-ivory text-[1.05rem] placeholder:text-ivory-muted/40 focus:outline-none focus:border-ivory transition-colors"
                    placeholder={
                        type === "email" ? "you@studio.com" : "Your full name"
                    }
                />
            )}
        </label>
    );
};

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("idle");

    const onSubmit = async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        const apiBase = (
            process.env.REACT_APP_API_URL || "http://localhost:8000"
        ).replace(/\/+$/, "");

        try {
            const response = await fetch(`${apiBase}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
                signal: controller.signal,
            });

            if (!response.ok) {
                throw new Error("Contact request failed");
            }

            setStatus("sent");
            setForm({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        } finally {
            clearTimeout(timer);
        }
    };

    return (
        <section
            id="contact"
            data-testid={TID.contact.root}
            className="relative w-full py-32 md:py-44 lg:py-52 border-t border-white/[0.06] overflow-hidden"
        >
            {/* ambient lower glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[480px] w-[1200px] rounded-full"
                style={{
                    background:
                        "radial-gradient(closest-side, hsl(48 30% 80% / 0.07), transparent)",
                }}
            />

            <div className="relative mx-auto max-w-7xl px-6 md:px-12">
                <Reveal>
                    <div className="flex items-center gap-3 mb-16 md:mb-24">
                        <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
                            05 /
                        </span>
                        <span className="eyebrow">Contact</span>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <h2
                                data-gsap-heading
                                className="font-display text-ivory leading-[1.02]"
                                style={{
                                    fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
                                    letterSpacing: "-0.035em",
                                }}
                            >
                                Let&apos;s make something{" "}
                                <span data-gsap-accent className="inline-block italic text-[#c4b5fd]">
                                    worth remembering.
                                </span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-8 max-w-md text-[1.02rem] leading-[1.75] text-ivory-dim">
                                Whether you're looking for a Full Stack Developer, collaborating on a product, or discussing an idea, every great project starts with a conversation.
                            </p>
                        </Reveal>
                        <Reveal delay={0.16}>
                            <a
                                href="mailto:omsrivastava042@gmail.com"
                                data-testid={TID.contact.emailLink}
                                className="group mt-8 inline-flex items-center gap-3 font-display text-[1.8rem] md:text-[2.2rem] text-ivory tracking-tight"
                            >
                                <span className="link-underline">
                                    omsrivastava042@gmail.com
                                </span>
                                <ArrowUpRight className="h-6 w-6 text-ivory-dim transition-all duration-500 group-hover:text-ivory group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-5">
                        <Reveal delay={0.08}>
                            <form
                                onSubmit={onSubmit}
                                data-testid={TID.contact.form}
                                className="space-y-10"
                            >
                                <Field
                                    id="cf-name"
                                    label="Name"
                                    required
                                    testId={TID.contact.nameInput}
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm((f) => ({
                                            ...f,
                                            name: e.target.value,
                                        }))
                                    }
                                />
                                <Field
                                    id="cf-email"
                                    label="Email"
                                    type="email"
                                    required
                                    testId={TID.contact.emailInput}
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm((f) => ({
                                            ...f,
                                            email: e.target.value,
                                        }))
                                    }
                                />
                                <Field
                                    id="cf-message"
                                    label="Project"
                                    multiline
                                    required
                                    testId={TID.contact.messageInput}
                                    value={form.message}
                                    onChange={(e) =>
                                        setForm((f) => ({
                                            ...f,
                                            message: e.target.value,
                                        }))
                                    }
                                />

                                <motion.button
                                    type="submit"
                                    disabled={status === "sending"}
                                    data-testid={TID.contact.submit}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.2, ease: EASE }}
                                    className="group relative inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-4 text-[0.9rem] font-medium text-obsidian hover:bg-white transition-colors duration-300"
                                >
                                    {status === "sent" ? (
                                        <>
                                            <Check className="h-4 w-4" />
                                            Message sent — thank you.
                                        </>
                                    ) : status === "sending" ? (
                                        "Sending..."
                                    ) : (
                                        <>
                                            Send message
                                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </>
                                    )}
                                </motion.button>
                                {status === "error" && (
                                    <p className="text-sm text-red-300" role="alert">
                                        Something went wrong. Please email me directly instead.
                                    </p>
                                )}
                            </form>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
