import type { Metadata } from "next";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import "./medapp.css";

export const metadata: Metadata = {
  title: "MedApp — Healthcare UX Case Study | Ashish Mali",
  description: "A four-week UX design case study exploring doctor appointment booking, family health management and reminders.",
  alternates: { canonical: "/projects/medapp" },
  openGraph: { title: "MedApp — Healthcare UX Case Study", description: "A patient-centered healthcare concept by Ashish Mali.", url: "/projects/medapp", images: ["/images/medapp_cover.png"], type: "article" },
};

const chapters = [ ["overview", "Overview"], ["research", "Research"], ["define", "Define"], ["structure", "Ideation"], ["design", "Design"], ["testing", "Testing"], ["reflection", "Reflection"] ] as const;
const needs = [
  ["Patients", "Find suitable doctors, book appointments and keep track of personal health information."],
  ["Families", "Coordinate appointments, prescriptions and reminders for multiple family members."],
  ["Caregivers", "Manage health-related schedules and records for the people they support."],
];
const insights = [
  ["Fragmented information", "Separate profiles and an organized health record can reduce the effort of coordinating care."],
  ["Booking uncertainty", "Clear doctor information, consultation types, availability and fees help users decide with confidence."],
  ["Missed follow-ups", "Configurable reminders and upcoming schedules help users remember appointments and prescribed medication."],
  ["Accessibility friction", "Simple navigation, understandable labels, language choices and manageable notifications can reduce confusion."],
];
const journey = [
  ["Discover", "Find a suitable doctor", "Specialty, location and search"],
  ["Compare", "Assess suitability and cost", "Doctor details and availability"],
  ["Book", "Choose a convenient slot", "Patient profile and confirmation"],
  ["Prepare", "Know what happens next", "Appointment details and reminders"],
  ["Follow up", "Keep health information organized", "Records and prescribed medication reminders"],
];
const modules = [
  ["01", "Onboarding & sign-in", "Mobile number, OTP, language selection and location preferences."],
  ["02", "Home & discovery", "A central place for saved doctors, upcoming schedules and health features."],
  ["03", "Appointment booking", "Search, select a doctor, choose consultation type and slot, confirm patient details and payment."],
  ["04", "Reminders", "Set and review appointment and prescribed medication reminders."],
  ["05", "Upcoming schedules", "See upcoming, completed and cancelled appointments; access call or reschedule options."],
  ["06", "Health files & store", "Organize health documents and explore the concept's healthcare store."],
];
const changes = [
  ["Patient profile", "Users wanted to change the patient during booking.", "Added a profile switch on the confirmation screen; kept profile and payment actions easy to reach."],
  ["Appointment reminder", "Users wanted a reminder option after payment.", "Added a reminder action on the success screen, along with appointment and payment details."],
  ["Medication recognition", "Users asked for medicine images in reminders.", "Added images to help users identify the medicine alongside its label."],
];
const swatches = [["#007BFF", "Primary"], ["#E4100D", "Error"], ["#5FC625", "Success"], ["#EAF1FF", "Surface"], ["#191E2B", "Text"]];

function Section({id, number, title, intro, children}: {id:string;number:string;title:string;intro?:string;children:React.ReactNode}) {
  return <section id={id} className="scroll-mt-32 border-t border-slate-200 py-12 md:py-20">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{number}</p>
    <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
    {intro && <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">{intro}</p>}
    <div className="mt-8 md:mt-10">{children}</div>
  </section>;
}
function Cards({items}: {items: string[][]}) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([title, copy])=><div key={title} className="rounded-2xl border border-slate-200 bg-[#f7faff] p-5 md:p-6"><h3 className="text-lg font-semibold text-[#191e2b]">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p></div>)}</div>;
}

export default function MedAppCaseStudy() {
  return <main className="medapp-light min-h-screen bg-white text-[#191e2b]">
    <CustomCursor />
    <a href="#overview" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-3 focus:text-black">Skip to case study</a>
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/#projects" className="rounded-md text-sm font-semibold text-blue-700 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">← Back to projects</Link>
        <span className="text-sm font-semibold tracking-tight">MedApp <span className="hidden text-slate-500 sm:inline">/ UX case study</span></span>
      </div>
      <nav aria-label="Case study sections" className="mx-auto flex max-w-6xl gap-5 overflow-x-auto whitespace-nowrap px-5 pb-3 text-xs font-medium text-slate-600 md:px-8">{chapters.map(([id,label])=><a key={id} href={`#${id}`} className="rounded-sm hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{label}</a>)}</nav>
    </header>
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <section className="medapp-hero grid items-center gap-8 py-12 md:grid-cols-[1fr_0.9fr] md:py-20">
        <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">Healthcare · Mobile app · UX case study</p>
          <h1 className="mt-4 text-5xl font-black leading-none tracking-tight sm:text-6xl md:text-7xl">Med<span className="text-[#007bff]">App</span></h1>
          <p className="mt-5 text-2xl font-medium tracking-tight md:text-3xl">Making everyday healthcare easier to manage.</p>
          <p className="mt-5 max-w-xl leading-7 text-slate-600">A patient-centered app concept that brings doctor appointment booking, family health information and reminders into a single, accessible experience.</p>
          <a href="#overview" className="mt-7 inline-flex rounded-full bg-blue-600 text-white px-6 py-3 text-sm font-semibold hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Explore case study ↓</a>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-[#eaf1ff]"><img src="/images/medapp_cover.png" alt="Original MedApp project cover showing the healthcare design concept" className="h-auto w-full object-contain" fetchPriority="high" /></figure>
      </section>
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-[#f1f6ff] p-5 sm:grid-cols-4 md:p-7">{[["Role","UX / UI design"],["Timeline","4 weeks"],["Platform","Mobile concept"],["Tools","Figma · FigJam"]].map(([label,value])=><div key={label}><p className="text-xs uppercase tracking-wider text-slate-500">{label}</p><p className="mt-2 text-sm font-semibold md:text-base">{value}</p></div>)}</div>
      <Section id="overview" number="01 / Overview" title="The challenge" intro="Finding a doctor is only one part of the healthcare experience. Patients and families also need to coordinate visits, manage information and remember follow-ups without jumping between disconnected tools.">
        <div className="grid gap-5 md:grid-cols-2"><div className="rounded-2xl bg-[#eaf1ff] p-6 text-[#191e2b] md:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-blue-800">Design question</p><h3 className="mt-4 text-2xl font-bold leading-snug">How might we make booking and managing care simpler for patients and their families?</h3></div><div className="rounded-2xl border border-slate-200 p-6 md:p-8"><h3 className="text-xl font-semibold">Objectives</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-slate-600"><li>Reduce friction in doctor discovery and booking.</li><li>Make health information easier to organize.</li><li>Support follow-ups with understandable, user-controlled reminders.</li><li>Create a consistent, approachable mobile experience.</li></ul></div></div>
      </Section>
      <Section id="research" number="02 / Research" title="Understanding the people behind the problem" intro="The original study explored target audiences, competitive products, empathy mapping and usability heuristics to identify design opportunities.">
        <Cards items={needs}/><h3 className="mb-4 mt-10 text-xl font-semibold">Key design opportunities</h3><Cards items={insights}/>
        <div className="mt-8 rounded-2xl border border-slate-200 p-6"><h3 className="text-xl font-semibold">Competitive review</h3><p className="mt-3 text-sm leading-6 text-slate-600">The original analysis reviewed Practo, Tata 1mg, Pristyn Care and MFine across appointment booking, consultations, health records, family profiles, medicine ordering and reminders. It informed opportunities for familiar navigation and a more integrated experience. This is a historical project review, not a current feature comparison.</p><div className="mt-5 flex flex-wrap gap-2">{["Practo","Tata 1mg","Pristyn Care","MFine"].map(x=><span key={x} className="rounded-full border border-slate-200 px-4 py-2 text-sm">{x}</span>)}</div></div>
      </Section>
      <Section id="define" number="03 / Define" title="From research to a clear user journey" intro="The original persona, empathy map and storyboard explore the needs of patients and family members coordinating a doctor visit and the follow-up care that comes after it.">
        <div className="rounded-2xl border border-blue-200 bg-[#eef2ff] p-6"><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Scenario from the study</p><h3 className="mt-3 text-xl font-semibold">Booking care for a family member</h3><p className="mt-3 leading-7 text-slate-600">A family caregiver needs to find a nearby doctor, compare consultation details, book a suitable time and keep track of the appointment and subsequent reminders.</p></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{journey.map(([phase,goal,opportunity],i)=><div key={phase} className="rounded-2xl border border-slate-200 p-4"><p className="text-xs text-blue-700">0{i+1}</p><h3 className="mt-2 font-semibold">{phase}</h3><p className="mt-2 text-sm text-slate-600">{goal}</p><p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-5 text-blue-800">{opportunity}</p></div>)}</div>
      </Section>
      <Section id="structure" number="04 / Ideation" title="Simplifying the flow before designing the UI" intro="Mind maps, information architecture, appointment flowcharts and paper sketches informed the low-fidelity wireframes in Figma.">
        <div className="rounded-2xl border border-slate-200 p-5 md:p-8"><h3 className="font-semibold">Core appointment booking flow</h3><ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{["Open home or booking","Search or choose a specialty","Select doctor and consultation","Choose date and time","Confirm patient and payment","View confirmation and reminder"].map((x,i)=><li key={x} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-3 text-sm"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800">{i+1}</span>{x}</li>)}</ol></div>
        <h3 className="mb-4 mt-8 text-xl font-semibold">Wireframe coverage</h3><div className="flex flex-wrap gap-2">{["Sign-in & OTP","Onboarding","Home & search","Doctor selection","Booking & payment","Upcoming schedule","Reminders","Store","Health files"].map(x=><span key={x} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600">{x}</span>)}</div>
      </Section>
      <Section id="design" number="05 / Design" title="A consistent visual language" intro="The original style guide uses Poppins, a clinical blue palette, reusable buttons, input fields, icons and components. The case study page itself uses the portfolio’s existing typography for consistency.">
        <div className="grid gap-4 md:grid-cols-2"><div className="rounded-2xl border border-slate-200 p-6"><h3 className="font-semibold">Original color palette</h3><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{swatches.map(([hex,label])=><div key={hex}><div className="h-14 rounded-xl border border-slate-200" style={{backgroundColor:hex}}/><p className="mt-2 text-xs font-medium">{label}</p><p className="text-xs text-slate-500">{hex}</p></div>)}</div></div><div className="rounded-2xl bg-[#eaf1ff] p-6 text-[#191e2b]"><p className="text-xs font-semibold uppercase tracking-widest text-blue-800">Original design typeface</p><p className="mt-4 text-4xl font-bold tracking-tight">Poppins</p><p className="mt-2 text-sm">Clear hierarchy · approachable forms · consistent components</p><p className="mt-6 text-xl font-semibold">34 / 28 / 22 / 20</p><p className="text-xs">Original title size scale</p><div className="mt-5 flex flex-wrap gap-2"><span className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Primary action</span><span className="rounded-lg border border-[#007bff] px-4 py-2 text-sm font-semibold text-blue-800">Secondary</span></div></div></div>
        <h3 className="mb-4 mt-10 text-2xl font-semibold">High-fidelity design coverage</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{modules.map(([number,title,copy])=><article key={number} className="rounded-2xl border border-slate-200 bg-[#f7faff] p-6"><p className="text-xs font-bold tracking-widest text-blue-700">{number}</p><h4 className="mt-3 text-lg font-semibold">{title}</h4><p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p></article>)}</div>
      </Section>
      <Section id="testing" number="06 / Test & iterate" title="Testing the experience with users" intro="The original case study reports prototype testing with three representative users, followed by another round after implementing feedback.">
        <div className="grid gap-4 md:grid-cols-[0.7fr_1.3fr]"><div className="rounded-2xl bg-[#eaf1ff] p-6 text-[#191e2b]"><p className="text-5xl font-bold">3</p><p className="mt-2 font-semibold">Representative participants</p><p className="mt-3 text-sm">Qualitative prototype feedback, not a production performance metric.</p></div><div className="rounded-2xl border border-slate-200 p-6"><h3 className="font-semibold">Test tasks</h3><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600"><li>Sign in using a mobile number.</li><li>View the upcoming appointment schedule.</li><li>Book an appointment and complete the payment flow.</li></ul></div></div>
        <h3 className="mb-4 mt-10 text-2xl font-semibold">Feedback → iteration</h3><div className="space-y-3">{changes.map(([title,before,after])=><article key={title} className="grid gap-4 rounded-2xl border border-slate-200 p-5 md:grid-cols-[0.7fr_1fr_1.2fr] md:p-6"><h4 className="font-semibold">{title}</h4><div><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Feedback</p><p className="mt-2 text-sm leading-6 text-slate-600">{before}</p></div><div><p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Design change</p><p className="mt-2 text-sm leading-6 text-slate-700">{after}</p></div></article>)}</div><p className="mt-5 text-sm leading-6 text-slate-500">The original study records positive qualitative reactions after the changes. No completion-rate or production impact figures were reported.</p>
      </Section>
      <Section id="reflection" number="07 / Reflection" title="What this project taught me" intro="This four-week design exercise reinforced the value of combining user-centered research, familiar interaction patterns, a coherent design system and iterative prototype testing.">
        <Cards items={[["Design for real contexts","Consider not only individual patients but also family members managing care."],["Prioritize clarity","Make patient identity, appointment details and next steps easy to understand."],["Iterate with evidence","Use observed friction and qualitative feedback to guide improvements."]]}/>
        <div className="mt-10 rounded-2xl border border-slate-200 p-6"><h3 className="font-semibold">Next steps</h3><p className="mt-3 text-sm leading-6 text-slate-600">Further testing with varied accessibility needs, clearer privacy and consent flows, and validation of booking edge cases would be useful before implementation. MedApp is a design concept, not a live clinical service.</p></div>
      </Section>
      <footer className="border-t border-slate-200 py-10"><p className="text-sm text-slate-500">MedApp · Product design case study</p><Link href="/#projects" className="mt-4 inline-flex rounded-full border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2">← Explore other projects</Link></footer>
    </div>
  </main>;
}
