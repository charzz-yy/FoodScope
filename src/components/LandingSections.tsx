import { CheckCircle2, Clock, ShieldCheck, Sprout } from 'lucide-react';
import { useState } from 'react';
import {
  CowSilhouetteIcon,
  EarthMissionGlobe,
  FloatingLeafPair,
  ImpactInstitutionIcon,
  ImpactLeafIcon,
  ImpactPlateIcon,
  SproutRaysAccent,
} from './FoodScopeIcons';

const PRODUCE_CRATE_IMG = '/src/assets/images/about_produce_crate_1798623071314.jpg';
const IMPACT_CATTLE_IMG = '/src/assets/images/impact_cattle_feeding_1798623070187.jpg';

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Share Available Food',
    description:
      'Households, events, schools, colleges, and hotels note freshly prepared or surplus food with approximate quantity, type, and preparation time.',
  },
  {
    number: '02',
    title: 'Route to the Right Need',
    description:
      'Freshly prepared meals are directed to nearby trusts, orphanages, and old-age homes, while suitable surplus food is matched for livestock care.',
  },
  {
    number: '03',
    title: 'Timely, Respectful Handover',
    description:
      'Coordinated local pickup helps food reach people or cattle quickly and cleanly before quality declines, keeping edible resources out of landfills.',
  },
];

const SAFETY_STANDARDS = [
  {
    icon: Clock,
    title: 'Freshness & Time Awareness',
    description:
      'Donated meals should be shared soon after preparation, with clear preparation times so recipients can serve safely.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean, Covered Handling',
    description:
      'Food is kept in clean, food-grade covered containers away from contaminants during temporary storage and transfer.',
  },
  {
    icon: Sprout,
    title: 'Separate Human & Cattle Streams',
    description:
      'Freshly cooked meals intended for charitable institutions stay strictly distinct from surplus food directed toward livestock feed.',
  },
  {
    icon: CheckCircle2,
    title: 'Responsible Community Handover',
    description:
      'Clear notes on ingredients, vegetarian or non-vegetarian type, and storage state support safe, dignified distribution.',
  },
];

export function LandingSections() {
  const [produceError, setProduceError] = useState(false);
  const [cattleError, setCattleError] = useState(false);

  return (
    <div className="relative overflow-x-clip">
      {/* 4. About FoodScope */}
      <section
        id="about-foodscope"
        className="relative bg-cream-50 pt-16 pb-14 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-20"
      >
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
          <div className="lg:col-span-6">
            <span className="mb-5 block h-[3px] w-12 rounded-full bg-forest-800/80" aria-hidden="true" />
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.015em] text-forest-900">
              About <span className="text-leaf-500">FoodScope</span>
            </h2>
            <p className="mt-5 max-w-[500px] text-[16px] sm:text-[18.5px] leading-[1.6] text-[#283823]">
              A platform that bridges the gap between food donors and those in need — be
              it people or livestock — by turning excess food into a resource, not waste.
            </p>
          </div>

          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[490px]">
              {/* Soft organic sage blob backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-0 bg-[#e9f0da]/85 organic-produce-mask"
              />
              {/* Hand-drawn sprout ticks top-left matching reference */}
              <SproutRaysAccent
                color="#4E7D28"
                className="pointer-events-none absolute -top-3 -left-1 z-20 h-10 w-12 -rotate-12"
              />

              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#f8f7f0] organic-produce-mask shadow-[0_10px_30px_rgba(43,76,36,0.08)]">
                {!produceError ? (
                  <img
                    src={PRODUCE_CRATE_IMG}
                    alt="Wooden crate filled with fresh green lettuce, ripe red tomatoes, orange carrots, and sweet corn"
                    referrerPolicy="no-referrer"
                    onError={() => setProduceError(true)}
                    className="h-full w-full object-cover object-center scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-sage-100 text-forest-800 font-medium">
                    Fresh Produce &amp; Surplus Food
                  </div>
                )}
              </div>

              {/* Stylized floating dual leaf cluster bottom-right matching reference */}
              <FloatingLeafPair className="pointer-events-none absolute -bottom-7 -right-3 sm:-right-6 z-20 h-20 w-24 sm:h-24 sm:w-28" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section
        id="how-it-works"
        className="relative bg-[#f4f6ec] py-14 sm:py-16 lg:py-20 border-y border-[#e4ead6]"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[600px]">
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.45rem)] font-bold leading-tight text-forest-900">
              How It <span className="text-leaf-500">Works</span>
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#33442e]">
              A straightforward path connecting surplus food sources with nearby
              communities and livestock care.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#d4dec0]">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={
                  idx === 0
                    ? 'md:pr-8 lg:pr-10'
                    : idx === 1
                      ? 'md:px-8 lg:px-10'
                      : 'md:pl-8 lg:pl-10'
                }
              >
                <span className="font-display text-[15px] font-bold tracking-wide text-leaf-600 tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-2 font-display text-[20px] sm:text-[22px] font-bold text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.62] text-[#34452f]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Mission (Organic wave backdrop matching reference image) */}
      <section
        id="our-mission"
        className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24"
      >
        {/* Organic flowing light sage curve spanning across section */}
        <svg
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M0 78C260 12 490 140 760 88C1050 32 1240 124 1440 60V288C1180 350 930 225 660 282C380 342 190 240 0 302V78Z"
            fill="#eef3e1"
            opacity="0.88"
          />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="flex justify-center lg:col-span-5">
            <EarthMissionGlobe className="h-auto w-full max-w-[270px] sm:max-w-[310px]" />
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.015em] text-forest-900">
              Our <span className="text-leaf-500">Mission</span>
            </h2>
            <p className="mt-4 max-w-[540px] text-[16.5px] sm:text-[19px] leading-[1.6] text-[#283823]">
              To reduce food waste, support charitable causes, and promote a sustainable
              future through responsible food redistribution.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Our Impact (Honest non-fabricated focus areas matching reference layout) */}
      <section
        id="our-impact"
        className="relative overflow-hidden bg-cream-50 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
      >
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,3.5vw,2.65rem)] font-bold leading-[1.12] text-forest-900">
              Our <span className="text-leaf-500">Impact</span>
            </h2>
            <p className="mt-2.5 max-w-[560px] text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#45563f]">
              FoodScope is designed to channel everyday generosity and surplus recovery
              into four practical community outcomes.
            </p>

            {/* 4 clean icon columns separated by subtle vertical hairlines (zero invented stats) */}
            <div className="mt-8 grid grid-cols-2 gap-y-7 gap-x-4 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#cfd8bd]">
              <div className="flex flex-col items-center px-3 text-center sm:px-4">
                <ImpactPlateIcon className="h-12 w-12" />
                <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-forest-900">
                  Meals Provided
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#485a42]">
                  Freshly prepared food shared with those in need
                </p>
              </div>

              <div className="flex flex-col items-center px-3 text-center sm:px-4">
                <ImpactInstitutionIcon className="h-12 w-12" />
                <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-forest-900">
                  Institutions Supported
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#485a42]">
                  Trusts, orphanages, and old-age homes
                </p>
              </div>

              <div className="flex flex-col items-center px-3 text-center sm:px-4">
                <ImpactLeafIcon className="h-12 w-12" />
                <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-forest-900">
                  Food Waste Reduced
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#485a42]">
                  Surplus redirected away from landfills
                </p>
              </div>

              <div className="flex flex-col items-center px-3 text-center sm:px-4">
                <div className="flex h-12 w-14 items-center justify-center">
                  <CowSilhouetteIcon color="#4D7E28" className="h-10 w-13" />
                </div>
                <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-forest-900">
                  Cattle Fed
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#485a42]">
                  Suitable surplus routed to livestock
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <SproutRaysAccent
                color="#4E7D28"
                className="pointer-events-none absolute -top-5 left-2 z-20 h-10 w-12 -rotate-12"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-0 bg-[#dde8c7]/80 organic-cattle-mask"
              />
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden organic-cattle-mask shadow-[0_12px_30px_rgba(31,57,27,0.12)]">
                {!cattleError ? (
                  <img
                    src={IMPACT_CATTLE_IMG}
                    alt="Herd of healthy brown and white cattle eating fresh green grass"
                    referrerPolicy="no-referrer"
                    onError={() => setCattleError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-sage-100 text-forest-800 font-medium">
                    Cattle Nourishment
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Food Safety & Trust */}
      <section
        id="food-safety"
        className="relative bg-[#f4f6ec] py-14 sm:py-16 lg:py-20 border-t border-[#e4ead6]"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[640px]">
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.45rem)] font-bold leading-tight text-forest-900">
              Food Safety &amp; <span className="text-leaf-500">Trust</span>
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#33442e]">
              Every handover should uphold dignity, freshness, and clear handling so
              both communities and livestock receive food responsibly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {SAFETY_STANDARDS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-4 border-t border-[#d6dfc3] pt-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e3eed1] text-forest-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-[18px] sm:text-[19px] font-bold text-forest-900">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#34452f]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. About Us */}
      <section
        id="about-us"
        className="relative bg-cream-50 pt-14 pb-20 sm:pt-18 sm:pb-24 lg:pt-20 lg:pb-24"
      >
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 items-start">
          <div className="lg:col-span-5">
            <span className="mb-4 block h-[3px] w-12 rounded-full bg-leaf-500" aria-hidden="true" />
            <h2 className="font-display text-[clamp(1.9rem,3.3vw,2.55rem)] font-bold leading-tight text-forest-900">
              About <span className="text-leaf-500">Us</span>
            </h2>
            <p className="mt-3 text-[15px] font-semibold text-forest-700">
              Good Food. Greater Purpose.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#2b3c26]">
            <p>
              FoodScope is a community-focused food redistribution initiative built around
              a simple idea: wholesome food prepared for people or available as surplus
              should never end up discarded when nearby homes, charitable institutions, or
              cattle rearers can put it to meaningful use.
            </p>
            <p>
              By bringing donors, schools, colleges, hotels, charitable trusts,
              orphanages, old-age homes, and cattleherds under one clear roof, FoodScope
              encourages everyday stewardship that cares for people, supports livestock,
              and protects our shared environment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
