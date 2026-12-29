import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpenCheck,
  CalendarDays,
  ClipboardCheck,
  CircleDollarSign,
  Clock3,
  MonitorCog,
  Stethoscope,
} from "lucide-react";
import { RegistrationForm } from "@/components/registration-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyRegistrationCTA } from "@/components/sticky-registration-cta";
import {
  additionalTrainingCategories,
  dentalModules,
} from "@/config/trainings";
import { siteConfig } from "@/config/site";

const informationBlocks = [
  {
    icon: Clock3,
    value: "6 أشهر",
    label: "مدة التكوين الإجمالية",
  },
  {
    icon: CalendarDays,
    value: "حصة أسبوعية",
    label: "من ساعتين",
  },
  {
    icon: BadgeCheck,
    value: "ستاج مضمون",
    label: "تدريب ميداني",
  },
  {
    icon: Stethoscope,
    value: "ورشة تدريبية",
    label: "يوم كامل بالعيادة",
  },
  {
    icon: CircleDollarSign,
    value: "500 درهم / الشهر",
    label: "200 درهم رسوم التسجيل (مرة واحدة فقط)",
  },
];

const synetBenefits = [
  {
    icon: BookOpenCheck,
    title: "تكوين حضوري نظري وتطبيقي",
    description: "تعلم حضوري يجمع بين الجانبين النظري والتطبيقي.",
  },
  {
    title: "8 محاور أساسية",
    icon: ClipboardCheck,
    description: "يشمل البرنامج ثمانية محاور أساسية في طب الأسنان.",
  },
  {
    icon: MonitorCog,
    title: "Logiciel dentaire",
    description: "التدريب على Logiciel dentaire.",
  },
  {
    icon: BadgeCheck,
    title: "ستاج مضمون",
    description: "يتضمن البرنامج تدريباً ميدانياً.",
  },
  {
    icon: CalendarDays,
    title: "يوم تطبيقي بالعيادة",
    description: "تطبيق عملي داخل عيادة طب الأسنان.",
  },
];

function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-green">
        {label}
      </p>
      <h2
        id={id}
        className="mt-2.5 text-2xl font-bold leading-[1.45] tracking-tight text-ink sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main id="contenu" className="pb-10 lg:pb-0">
        <section
          id="accueil"
          aria-labelledby="hero-title"
          className="scroll-mt-20 border-b border-line bg-white"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-10 lg:py-16">
            <div className="max-w-2xl">
              <p className="inline-flex rounded-md bg-sky px-3 py-2 text-xs font-bold leading-5 text-green">
                تكوين حضوري تطبيقي بالدار البيضاء (Casablanca)
              </p>
              <h1
                id="hero-title"
                className="mt-5 text-[1.65rem] font-bold leading-[1.45] tracking-tight text-ink sm:text-4xl sm:leading-[1.4] lg:text-[2.75rem]"
              >
                <span className="block">
                  <bdi dir="ltr" className="block">
                    Assistante Dentaire Professionnelle
                  </bdi>
                </span>
                <span className="mt-1 block text-[1.42rem] leading-[1.5] sm:text-3xl lg:text-[2.35rem]">
                  مؤهلة لسوق الشغل في{" "}
                  <span className="whitespace-nowrap text-[#9f4a0c]">
                    6 أشهر
                  </span>
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-8 text-muted">
                تكوين متكامل حضوري بالدار البيضاء، يجمع بين التكوين النظري
                والتطبيقي والتدريب الميداني داخل عيادة طب الأسنان.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#inscription"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange px-6 py-3 text-sm font-bold text-ink transition hover:bg-orange/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  سجّلي الآن
                  <ArrowLeft aria-hidden="true" size={17} />
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("السلام عليكم، بغيت معلومات على تكوين Assistante Dentaire Professionnelle مع SYNET Formation.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-green/25 bg-white px-5 py-3 text-sm font-bold text-green transition hover:bg-sky focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  تواصلي معنا
                  <ArrowLeft aria-hidden="true" size={16} />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px]">
              <div className="relative aspect-[1.18/1] overflow-hidden rounded-2xl bg-sky sm:aspect-[1.3/1]">
                <Image
                  src={siteConfig.heroImage}
                  alt="تطبيق مهني في مجال طب الأسنان"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink">
                  صورة توضيحية
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="معلومات التكوين"
          className="border-b border-line bg-sky/60 py-7 sm:py-9"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-4 sm:px-8 lg:grid-cols-5 lg:px-10">
            {informationBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <article
                  key={block.value}
                  className="flex min-h-[118px] flex-col justify-between rounded-xl border border-line bg-white p-4 shadow-card sm:min-h-[136px] sm:p-5"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-sky text-green">
                    <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                  </span>
                  <div className="mt-4">
                    <p className="text-lg font-bold leading-7 text-green sm:text-xl">
                      {block.value}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                      {block.label}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="avantages"
          aria-labelledby="benefits-title"
          className="scroll-mt-20 py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              id="benefits-title"
              label="SYNET Formation"
              title="علاش تختاري SYNET Formation؟"
              description="تكوين مهني يجمع بين المعرفة النظرية والتطبيق في مجال طب الأسنان."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {synetBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className="rounded-xl border border-line bg-white p-5 transition-colors hover:border-green/30 hover:bg-mist sm:p-5"
                  >
                    <span className="grid size-11 place-items-center rounded-lg bg-sky text-green">
                      <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 text-base font-bold leading-7 text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
            <div className="mt-7 flex flex-col gap-3 rounded-xl border border-green/15 bg-sky/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-sm leading-6 text-ink">
                اكتشفي محاور التكوين خطوة بخطوة.
              </p>
              <a
                href="#programme"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green px-5 text-sm font-bold text-white transition hover:bg-green/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                تعرّفي على المحاور
                <ArrowLeft aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </section>

        <section
          id="programme"
          aria-labelledby="program-title"
          className="scroll-mt-20 border-y border-line bg-mist py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              id="program-title"
              label="برنامج التكوين"
              title="تعرّفي على محاور التكوين بالتفصيل"
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {dentalModules.map((module) => (
                <details
                  key={module.number}
                  className="group rounded-xl border border-line bg-white"
                >
                  <summary className="flex min-h-[62px] cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange [&::-webkit-details-marker]:hidden">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-sky text-xs font-bold text-green">
                      {module.number}
                    </span>
                    <h3
                      dir="ltr"
                      className="min-w-0 flex-1 text-left text-sm font-bold leading-6 text-ink sm:text-base"
                    >
                      {module.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-lg leading-none text-green transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="border-t border-line px-4 pb-4 pt-3 text-sm leading-7 text-muted">
                    {module.description}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <h3 className="text-sm font-bold text-ink">محاور مكمّلة</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {additionalTrainingCategories.map((category) => (
                  <li
                    key={category}
                    dir="ltr"
                    className="rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-ink"
                  >
                    {category}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="pratique"
          aria-labelledby="practical-title"
          className="scroll-mt-20 border-y border-line bg-mist py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              id="practical-title"
              label="تدريب ميداني"
              title="التطبيق العملي داخل عيادة طب الأسنان"
              description="محطة عملية تجمع الورشة التدريبية والتطبيق في بيئة العيادة، إلى جانب الستاج المضمون."
            />
            <div className="mt-7 grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
              <article className="relative overflow-hidden rounded-2xl border border-green/15 bg-white p-6 shadow-card sm:p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-sky text-green">
                  <Stethoscope aria-hidden="true" size={24} strokeWidth={1.8} />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-wide text-green">
                  ورشة تدريبية
                </p>
                <h3 className="mt-2 text-2xl font-bold leading-[1.45] text-ink sm:text-3xl">
                  يوم كامل بالعيادة
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  يوم تطبيقي داخل عيادة طب الأسنان للتعرّف على الجانب العملي
                  للتكوين في بيئة العيادة.
                </p>
              </article>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <article className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-sky text-green">
                    <ClipboardCheck
                      aria-hidden="true"
                      size={21}
                      strokeWidth={1.8}
                    />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      التدريب الميداني
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      تجربة عملية ضمن مسار التكوين.
                    </p>
                  </div>
                </article>
                <article className="flex items-start gap-4 rounded-2xl border border-green/20 bg-sky/60 p-5 sm:p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-green">
                    <BadgeCheck
                      aria-hidden="true"
                      size={21}
                      strokeWidth={1.8}
                    />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">
                      ستاج مضمون
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      تدريب ميداني مضمون ضمن البرنامج.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section
          id="inscription"
          aria-labelledby="registration-title"
          className="scroll-mt-20 border-t border-line bg-sky/60 py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-12 lg:px-10">
            <div className="max-w-lg">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-green">
                التسجيل
              </p>
              <h2
                id="registration-title"
                className="mt-2.5 text-2xl font-bold leading-[1.45] tracking-tight text-ink sm:text-3xl"
              >
                بداي مستقبلك المهني اليوم!
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                اكتشفي تكوين Assistante Dentaire Professionnelle والتحقي
                ببرنامج يجمع بين التعلم النظري والتطبيق الميداني.
              </p>
              <a
                href="#registration-form"
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange px-5 text-sm font-bold text-ink transition hover:bg-orange/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
              >
                سجلي الآن
                <ArrowLeft aria-hidden="true" size={16} />
              </a>
            </div>
            <div id="registration-form">
              <RegistrationForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyRegistrationCTA />
    </div>
  );
}
