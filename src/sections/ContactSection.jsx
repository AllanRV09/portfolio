import { useState } from "react"
import { useToast } from "../hooks/useToast"
import { Toast } from "../components/Toast"

export function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        website: "",
    })

    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { toast, leaving, showToast, closeToast } = useToast()

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        setErrors(prev => ({
            ...prev,
            [name]: ''
        }))
    }

    const validateForm = () => {
        let newErrors = {}

        if (!formData.name.trim()) newErrors.name = "The name is required"

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!formData.email) {
            newErrors.email = "The email is required"
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "The email format is invalid"
        }

        if (!formData.message.trim()) newErrors.message = "Tell me a little about your project"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {
            setIsSubmitting(true);

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    showToast('success', "Thank you! I'll get back to you as soon as possible.");
                    setFormData({ name: '', email: '', message: '', website: '' });
                } else {
                    showToast('error', 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error("Error:", error);
                showToast('error', 'Something went wrong. Please try again.');
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <section id="contact" data-theme="light" className="relative z-10 -mt-54 flex flex-col items-center text-center p-[1.5rem] scroll-mt-20 sm:-mt-60 sm:scroll-mt-0 sm:p-[3rem] md:-mt-68 lg:-mt-42 text-surface bg-surface">
            <div className="p-[1.5rem] sm:p-[3rem] pb-16 sm:pb-24 rounded-lg h-full w-full bg-[linear-gradient(0deg,_#4E4A44,_#0E0E0E)] z-30">
                <h2 className="uppercase m-auto text-[clamp(3.3rem,8vw,6rem)] max-w-[12ch] font-semibold leading-[0.9] tracking-tighter text-surface">Let's Make It Happen</h2>

                <div className="mt-12 border border-surface/10 m-auto w-[100%] md:w-[36rem] px-4 py-12 rounded-xl bg-surface/5">
                    <h3 className="mb-2 font-semibold text-2xl md:text-4xl tracking-tight text-surface">Have a project in mind?</h3>
                    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-7 text-left">
                        <div>
                            <label htmlFor="contact-name" className="sr-only">Your name</label>
                            <input id="contact-name" type="text" placeholder="Your name" name="name" value={formData.name} onChange={handleChange}
                                autoComplete="name"
                                aria-invalid={errors.name ? "true" : undefined}
                                aria-describedby={errors.name ? "contact-name-error" : undefined}
                                className={`w-full sm:text-xl rounded-xl px-4 py-3 bg-surface/5 text-surface placeholder:text-surface/80 transition-colors border focus:outline-none focus:border-accent ${errors.name ? 'border-red-400' : 'border-surface/20'}`}
                            />
                            {errors.name && <p id="contact-name-error" role="alert" className="mt-4 text-red-400 text-xs">{errors.name}</p>}
                        </div>

                        <div>
                            <label htmlFor="contact-email" className="sr-only">Your email address</label>
                            <input id="contact-email" type="email" placeholder="Your email address" name="email" value={formData.email} onChange={handleChange}
                                autoComplete="email"
                                aria-invalid={errors.email ? "true" : undefined}
                                aria-describedby={errors.email ? "contact-email-error" : undefined}
                                className={`w-full sm:text-xl rounded-xl px-4 py-3 bg-surface/5 text-surface placeholder:text-surface/80 transition-colors border focus:outline-none focus:border-accent ${errors.email ? 'border-red-400' : 'border-surface/20'}`}
                            />
                            {errors.email && <p id="contact-email-error" role="alert" className="mt-4 text-red-400 text-xs">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="sr-only">Tell me about your business or project</label>
                            <textarea id="contact-message" placeholder="Tell me about your business or project" name="message" value={formData.message} onChange={handleChange}
                                aria-invalid={errors.message ? "true" : undefined}
                                aria-describedby={errors.message ? "contact-message-error" : undefined}
                                className={`w-full sm:text-xl min-h-30 border rounded-xl px-4 py-3 bg-surface/5 text-surface placeholder:text-surface/80 resize-none transition-colors focus:outline-none focus:border-accent ${errors.message ? 'border-red-400' : 'border-surface/20'}`}
                            />
                            {errors.message && <p id="contact-message-error" role="alert" className="text-red-400 text-xs">{errors.message}</p>}
                        </div>

                        <label htmlFor="contact-website" aria-hidden="true" className="sr-only">Website</label>
                        <input
                            id="contact-website"
                            type="text"
                            name="website"
                            value={formData.website}
                            onChange={handleChange}
                            tabIndex={-1}
                            aria-hidden="true"
                            autoComplete="off"
                            style={{
                                position: "absolute",
                                left: "-9999px",
                                opacity: 0,
                                height: 0,
                                width: 0,
                            }}
                        />

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-6 py-4 text-xs sm:text-base font-semibold leading-4 text-center rounded-xl bg-surface text-background hover:bg-accent/90 transition-all md:whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {isSubmitting ? 'Sending...' : 'Get in Touch'}
                        </button>
                    </form>
                </div>
            </div>

            <Toast toast={toast} leaving={leaving} onClose={closeToast} />
        </section>
    )
}
