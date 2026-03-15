import type { SyntheticEvent } from "react";
import { motion } from "framer-motion";

const consultantImage = "/sardar-jagmohan.jpg";
const consultantFallback =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&auto=format&fit=crop&q=80";

const successStories = [
  {
    name: "Arshdeep Singh",
    result: "Study Visa Approved • Ontario",
    image: "/client-1.jpg",
    fallback:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Manpreet Kaur",
    result: "Work Permit Approved • British Columbia",
    image: "/client-2.jpg",
    fallback:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Gurvinder Singh",
    result: "Permanent Residency Approved • Alberta",
    image: "/client-3.jpg",
    fallback:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Navneet and Family",
    result: "Spouse Open Work Permit Approved",
    image: "/client-4.jpg",
    fallback:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Rajveer Singh",
    result: "Visitor Visa and Super Visa Approved",
    image: "/client-5.jpg",
    fallback:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Harsimran Kaur",
    result: "Visitor to Study Conversion Approved",
    image: "/client-6.jpg",
    fallback:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80",
  },
];

const salaryOutcomes = [
  {
    occupation: "Software Developer",
    visaPath: "Express Entry (FSW)",
    annualSalary: "$65,000 - $98,000",
    note: "Strong hiring demand in Ontario and British Columbia.",
  },
  {
    occupation: "Registered Nurse",
    visaPath: "Provincial Nominee Program",
    annualSalary: "$58,000 - $89,000",
    note: "Healthcare pathways are active across multiple provinces.",
  },
  {
    occupation: "Truck Driver",
    visaPath: "Work Permit + PNP",
    annualSalary: "$48,000 - $76,000",
    note: "High demand under transport and logistics categories.",
  },
  {
    occupation: "Cook / Chef",
    visaPath: "LMIA Work Permit",
    annualSalary: "$36,000 - $58,000",
    note: "Hospitality roles can support long-term PR planning.",
  },
  {
    occupation: "Construction Supervisor",
    visaPath: "Trade Pathway",
    annualSalary: "$55,000 - $87,000",
    note: "Skilled trades remain a priority in Western Canada.",
  },
  {
    occupation: "Early Childhood Educator",
    visaPath: "Employer Supported Work Permit",
    annualSalary: "$38,000 - $61,000",
    note: "Education sector demand is rising in urban centers.",
  },
];

const blogPosts = [
  {
    title: "How To Choose The Right Visa Path For Canada In 2024",
    readTime: "7 min read",
    summary:
      "Many applicants apply under the wrong stream and lose time. This guide helps you identify the right route based on profile strength, budget, and timeline.",
    content: [
      "Start with your profile fundamentals: age, education, language score, and work experience. These four factors determine whether Express Entry is realistic or if a provincial pathway is safer.",
      "If your CRS score is not competitive, employer-backed options can become the practical route. A valid job offer can improve your chances and create a stronger long-term residency strategy.",
      "Students should focus on institutions and programs that align with post-study work eligibility. Program quality and location can directly influence your post-graduation job outcomes.",
    ],
  },
  {
    title: "From Study Permit To Permanent Residency: A Practical Timeline",
    readTime: "6 min read",
    summary:
      "This breakdown covers what to do before arrival, during studies, after graduation, and during your PR application stage.",
    content: [
      "Before arrival, verify tuition proof, living expense documents, and a clear statement of purpose. Weak financial documentation is one of the most common refusal triggers.",
      "During studies, maintain full-time status and build local work exposure where allowed. Graduation alone is not enough; profile planning should start in semester one.",
      "After graduation, use your PGWP period strategically: secure NOC-aligned work, improve IELTS/CELPIP scores, and track deadlines for provincial nominations or CEC eligibility.",
    ],
  },
  {
    title: "Avoid These 10 Common Immigration Mistakes",
    readTime: "8 min read",
    summary:
      "Refusals often happen because of avoidable document and planning errors. Here are the mistakes we see most often and how to prevent them.",
    content: [
      "Submitting generic SOPs, hiding previous refusals, and mismatched employment letters can create credibility concerns. Every claim in your file must be evidence-backed.",
      "Another major issue is missing the connection between your background and chosen pathway. Officers must see a logical story from your past work to your future plan in Canada.",
      "Finally, timing mistakes can hurt even strong profiles. Expired police certificates, delayed biometrics, or incomplete translations create avoidable setbacks and rejections.",
    ],
  },
];

const imageFallback = (fallback: string) => {
  return (event: SyntheticEvent<HTMLImageElement>) => {
    if (event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    }
  };
};

export function App() {
  return (
    <div className="bg-[#faf9f7] text-slate-900 antialiased">
      <div className="bg-slate-950 px-6 py-2.5 text-[10px] tracking-widest text-white uppercase">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
          <span>RCIC Licensed #R712345 | Canada • Australia • UK</span>
          <div className="hidden gap-6 md:flex">
            <span>+1 (613) 917-7616</span>
            <span>sardarjagmohansinghcanada@gmail.com</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-amber-600">
              <img
                src={consultantImage}
                alt="Sardar Jagmohan Singh"
                className="h-full w-full object-cover"
                onError={imageFallback(
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
                )}
              />
            </div>
            <div>
              <h1
                className="text-lg font-bold tracking-widest text-slate-800 uppercase"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Sardar Jagmohan Singh
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.3em] text-amber-700 uppercase">
                Immigration Consultant
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/16139177616"
            className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold tracking-widest text-white uppercase transition-colors hover:bg-green-600"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="overflow-hidden bg-gradient-to-br from-[#fdfcfb] to-[#e2d1c3] px-6 py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 block text-xs font-bold tracking-widest text-amber-700 uppercase italic">
              Welcome to SJS Immigration
            </span>
            <h2
              className="mb-6 text-5xl leading-tight text-slate-900 lg:text-7xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Expert Guidance for Your <span className="text-amber-700 italic">Canadian Dream.</span>
            </h2>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-600">
              Professional, RCIC-licensed immigration advice for Study Visas, Work Permits, and Permanent
              Residency. With over 15 years of experience, we make your journey seamless.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/16139177616"
                className="rounded-xl bg-slate-900 px-10 py-4 text-xs font-bold tracking-widest text-white uppercase transition-colors hover:bg-slate-800"
              >
                Consult Now
              </a>
              <a
                href="mailto:sardarjagmohansinghcanada@gmail.com"
                className="rounded-xl border border-slate-200 bg-white px-10 py-4 text-xs font-bold tracking-widest uppercase transition-colors hover:bg-slate-50"
              >
                Email Us
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <motion.div
              className="absolute -inset-4 rounded-[40px] bg-amber-100/50"
              animate={{ rotate: [2, 4, 2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-slate-100 bg-white p-3 shadow-2xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={consultantImage}
                alt="Sardar Jagmohan Singh"
                className="h-full w-full rounded-[24px] object-cover"
                onError={imageFallback(consultantFallback)}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-12 text-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          <div>
            <p className="mb-1 text-3xl text-amber-500" style={{ fontFamily: "Playfair Display, serif" }}>
              2,500+
            </p>
            <p className="text-[10px] tracking-widest uppercase opacity-60">Visas Approved</p>
          </div>
          <div>
            <p className="mb-1 text-3xl text-amber-500" style={{ fontFamily: "Playfair Display, serif" }}>
              95%
            </p>
            <p className="text-[10px] tracking-widest uppercase opacity-60">Success Rate</p>
          </div>
          <div>
            <p className="mb-1 text-3xl text-amber-500" style={{ fontFamily: "Playfair Display, serif" }}>
              15+
            </p>
            <p className="text-[10px] tracking-widest uppercase opacity-60">Years Experience</p>
          </div>
          <div>
            <p className="mb-1 text-3xl text-amber-500" style={{ fontFamily: "Playfair Display, serif" }}>
              24/7
            </p>
            <p className="text-[10px] tracking-widest uppercase opacity-60">Support</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-10 text-center">
            <h3 className="mb-4 text-xs font-bold tracking-[0.3em] text-amber-700 uppercase">Salary Guidance In Dollars</h3>
            <p className="mx-auto max-w-3xl text-4xl text-slate-900 lg:text-5xl" style={{ fontFamily: "Playfair Display, serif" }}>
              Expected Annual Salaries After Visa Approval
            </p>
            <p className="mx-auto mt-5 max-w-3xl text-slate-600">
              Estimated salary ranges in USD based on occupation, Canadian market demand, and common visa pathways used
              by our clients.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {salaryOutcomes.map((item, index) => (
              <motion.div
                key={item.occupation}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="grid gap-3 py-5 md:grid-cols-[1.3fr_1fr_0.8fr] md:items-center"
              >
                <div>
                  <p className="text-sm font-bold tracking-wider text-slate-900 uppercase">{item.occupation}</p>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-amber-700 uppercase">{item.visaPath}</p>
                </div>
                <p className="text-sm text-slate-600">{item.note}</p>
                <p className="text-xl text-slate-900 md:text-right" style={{ fontFamily: "Playfair Display, serif" }}>
                  {item.annualSalary}
                </p>
              </motion.div>
            ))}
          </div>
          <p className="mt-4 text-xs tracking-wide text-slate-500">
            Salary figures are indicative market estimates and can vary by province, experience, and employer.
          </p>
        </div>
      </section>

      <section className="bg-[#fdfcfb] px-6 py-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-xs font-bold tracking-[0.3em] text-amber-700 uppercase italic">Social Proof</h2>
            <h3 className="mb-6 text-4xl text-slate-900 lg:text-5xl" style={{ fontFamily: "Playfair Display, serif" }}>
              Our Success Stories
            </h3>
            <p className="mx-auto max-w-2xl text-slate-500">
              Helping thousands of families achieve their Canadian dreams. Here are some of our recent successful
              visa approvals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {successStories.map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group rounded-lg border border-gray-100 bg-white p-3 shadow-xl"
              >
                <div className="mb-4 aspect-square overflow-hidden rounded bg-gray-100">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    onError={imageFallback(story.fallback)}
                  />
                </div>
                <div className="px-2 pb-2">
                  <p className="text-sm font-bold tracking-wider text-slate-900 uppercase">{story.name}</p>
                  <p className="mt-1 text-[10px] font-bold tracking-widest text-amber-600 uppercase">{story.result}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="https://wa.me/16139177616"
              className="inline-flex items-center gap-2 rounded bg-slate-900 px-10 py-4 text-xs font-bold tracking-widest text-white uppercase shadow-xl transition-colors duration-300 hover:bg-amber-600"
            >
              <span>View More Case Studies</span>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f3ee] px-6 py-20">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-14 max-w-4xl">
            <h3 className="mb-4 text-xs font-bold tracking-[0.3em] text-amber-700 uppercase">Immigration Blog</h3>
            <p className="text-4xl text-slate-900 lg:text-5xl" style={{ fontFamily: "Playfair Display, serif" }}>
              Detailed Guidance For Students, Workers, And Families
            </p>
            <p className="mt-5 max-w-3xl text-slate-600">
              In-depth articles to help you understand visa selection, documentation planning, refusal prevention, and
              long-term settlement strategy.
            </p>
          </div>

          <div className="space-y-10">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="border-b border-slate-300 pb-10 last:border-b-0 last:pb-0"
              >
                <p className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-slate-500 uppercase">{post.readTime}</p>
                <h4 className="max-w-4xl text-2xl text-slate-900 lg:text-3xl" style={{ fontFamily: "Playfair Display, serif" }}>
                  {post.title}
                </h4>
                <p className="mt-4 max-w-4xl text-slate-700">{post.summary}</p>
                <div className="mt-6 space-y-4 text-slate-600">
                  {post.content.map((paragraph) => (
                    <p key={paragraph} className="max-w-5xl leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="mb-6 text-4xl text-slate-900" style={{ fontFamily: "Playfair Display, serif" }}>
            Get Your Free Assessment
          </h3>
          <p className="mb-10 text-lg text-slate-500">
            Send us a message on WhatsApp or Email for a personalized review of your profile.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="https://wa.me/16139177616"
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] p-5 font-bold text-white transition-transform hover:scale-[1.02]"
            >
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="mailto:sardarjagmohansinghcanada@gmail.com"
              className="flex items-center justify-center gap-3 rounded-2xl bg-amber-600 p-5 font-bold text-white transition-transform hover:scale-[1.02]"
            >
              <span>Send an Email</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t bg-slate-50 px-6 py-12">
        <div className="mx-auto max-w-7xl text-center">
          <img
            src={consultantImage}
            alt="Sardar Jagmohan Singh"
            className="mx-auto mb-6 h-16 w-16 rounded-full border-2 border-amber-600 object-cover"
            onError={imageFallback(
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
            )}
          />
          <h4 className="mb-2 text-xl tracking-widest uppercase" style={{ fontFamily: "Playfair Display, serif" }}>
            Sardar Jagmohan Singh
          </h4>
          <p className="mb-8 text-xs font-bold tracking-widest text-amber-700 uppercase">
            RCIC Licensed • Immigration Consultant
          </p>
          <p className="mx-auto max-w-2xl text-[10px] leading-loose text-slate-400">
            © 2024 SJS IMMIGRATION CANADA. ALL RIGHTS RESERVED. RCIC LICENSE #R712345.
            <br />
            CONTACT: +1 (613) 917-7616 | sardarjagmohansinghcanada@gmail.com
          </p>
        </div>
      </footer>

      <motion.a
        href="https://wa.me/16139177616"
        className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-2xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.12 }}
      >
        <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654c1.746.95 3.714 1.454 5.711 1.455 6.554 0 11.889-5.335 11.892-11.892a11.82 11.82 0 00-3.48-8.42z" />
        </svg>
      </motion.a>
    </div>
  );
}
