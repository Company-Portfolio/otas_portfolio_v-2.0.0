import { useState } from 'react'
import axios from "axios"
import toast, { Toaster } from 'react-hot-toast'
import Hero from '../components/sections/Hero'
import { ArrowRight } from "lucide-react"
import { ClientLogos } from '../components/sections/ClientLogos'
import { useLanguage } from "@/i18n/language";

function Contact() {
    const { content } = useLanguage();
    const copy = content.ui.contact;
    const [userRegistration, setUserRegistration] = useState({
        name: "",
        phone: "",
        serviceType: "",
        details: ""
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!userRegistration.name || !userRegistration.phone || !userRegistration.serviceType || !userRegistration.details) {
            toast.error(copy.required)
            return
        }

        try {
            setLoading(true)
            const response = await axios.post("https://otas-api.vercel.app/api/contacts", userRegistration)

            if (response.status === 201 || response.status === 200) {

                toast.success(copy.sent, {
                    position: "top-center"
                })

                setUserRegistration({
                    name: "",
                    phone: "",
                    serviceType: "",
                    details: ""
                })
            }
        } catch (error) {
            console.error("Submission error details:", error)
            toast.error(copy.failed)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main>

            <Toaster />

            {/* Hero Section */}
            <section className='relative'>
                <Hero images={content.contact.banner} title={content.heroImg.contactTitle} className="w-full" />
            </section>

            {/* Form Section */}
            <section className="py-16 md:py-24 select-none w-full relative z-10 -mt-10 xl:-mt-40">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                        {/* LEFT SIDE: FORM CARD */}
                        <div className="lg:col-span-6 bg-white border-2 border-slate-200 rounded-[24px] p-6 sm:p-8 md:p-10 w-full max-w-[540px] mx-auto relative z-10">
                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* business man */}
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="block text-slate-900 text-[20px] md:text-lg font-aj11">
                                        {copy.name}
                                    </label>
                                    <input
                                        type="text"
                                        placeholder={copy.namePlaceholder}
                                        id="contact-name"
                                        value={userRegistration.name}
                                        onChange={(e) => setUserRegistration({ ...userRegistration, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-md font-aj11 text-sm focus:outline-none focus:border-primary transition-all placeholder-slate-400"
                                    />
                                </div>

                                {/* business man phone */}
                                <div className="space-y-2">
                                    <label htmlFor="contact-phone" className="block text-slate-900 text-[20px] md:text-lg font-aj11">
                                        {copy.phone}
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder={copy.phonePlaceholder}
                                        id="contact-phone"
                                        value={userRegistration.phone}
                                        onChange={(e) => setUserRegistration({ ...userRegistration, phone: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-md font-aj11 text-sm focus:outline-none focus:border-primary transition-all placeholder-slate-400"
                                    />
                                </div>

                                {/* business service */}
                                <div className="space-y-2">
                                    <label htmlFor="contact-serviceType" className="block text-slate-900 text-[20px] md:text-lg font-aj11">
                                        {copy.service}
                                    </label>
                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-3 border border-slate-200 rounded-md font-aj11 text-sm focus:outline-none focus:border-primary transition-all placeholder-slate-400 text-slate-900"
                                            id="contact-serviceType"
                                            value={userRegistration.serviceType}
                                            onChange={(e) => setUserRegistration({ ...userRegistration, serviceType: e.target.value })}
                                        >
                                            <option value="" className='text-slate-900'>{copy.selectService}</option>
                                            <option value="Website Development">{copy.website}</option>
                                            <option value="Other">{copy.email}</option>
                                            <option value="AI Agent">{copy.ai}</option>
                                            <option value="POS System">{copy.pos}</option>
                                            <option value="Software Development">{copy.software}</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                            {/* <svg className="fill-current h-4 w-4" xmlns="" viewBox="0 0 20 20">
                                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                            </svg> */}
                                        </div>
                                    </div>
                                </div>

                                {/* business details */}
                                <div className="space-y-2">
                                    <label htmlFor="contact-details" className="block text-slate-900 text-[20px] md:text-lg font-aj11">
                                        {copy.details}
                                    </label>
                                    <textarea
                                        rows={4}
                                        placeholder={copy.detailsPlaceholder}
                                        id="contact-details"
                                        value={userRegistration.details}
                                        onChange={(e) => setUserRegistration({ ...userRegistration, details: e.target.value })}
                                        className="w-full px-4 py-3 bg-[#FBFBFB] border border-slate-200 rounded-xl font-aj11 text-sm focus:outline-none focus:border-primary transition-all resize-none placeholder-slate-400"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-primary hover:bg-blue-600 disabled:bg-blue-400 text-white rounded-md flex items-center justify-center gap-2 transition-colors font-aj11 text-base shadow-sm cursor-pointer"
                                >
                                    <span>{loading ? copy.sending : copy.submit}</span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>

                                <p className="text-[15px] font-bold text-primary font-myanmar leading-relaxed pt-2">
                                    * {copy.followUp}
                                </p>

                            </form>
                        </div>

                        {/* RIGHT SIDE: CONTENT DESIGN */}
                        <div className="lg:col-span-6 space-y-6 text-left lg:pl-6">
                            <h2 className="lg:text-[64px] sm:text-5xl md:text-[56px] lg:text-[60px] text-slate-950 font-aj11 leading-tight tracking-tight">
                                {copy.heading}
                            </h2>
                             <p className="text-slate-800 lg:text-[24px] sm:text-lg md:text-[20px] font-bold font-myanmar leading-relaxed max-w-xl w-[90%]">
                                {copy.description}
                            </p>
                            <div className="space-y-4 pt-2">
                                <p className="text-2xl sm:text-3xl md:text-[38px] font-extrabold text-primary font-aj11 tracking-wide">
                                    {copy.hours}
                                </p>
                                <p className="text-2xl sm:text-3xl md:text-[38px] font-extrabold text-primary font-aj11 tracking-wide">
                                    {copy.phoneLabel}: <span className="select-all">09 95 120 7795</span>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section>
                <ClientLogos />
            </section>
        </main>
    )
}

export default Contact