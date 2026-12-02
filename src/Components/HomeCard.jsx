
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

const FALLBACK_SERVICES = [
  {
    _id: "fallback-web",
    title: "Web Development",
    excerpt:
      "Responsive, accessible websites and web applications built for real users.",
    data: { icon: "⌘" },
  },
  {
    _id: "fallback-fullstack",
    title: "Full-Stack Solutions",
    excerpt:
      "Thoughtful frontend and backend implementation for complete digital products.",
    data: { icon: "✦" },
  },
  {
    _id: "fallback-ui",
    title: "UI Implementation",
    excerpt:
      "Clean, modern interfaces translated from ideas and designs into polished experiences.",
    data: { icon: "◌" },
  },
];

const FALLBACK_TESTIMONIALS = [
  {
    _id: "fallback-testimonial",
    title: "Let’s build something meaningful",
    excerpt:
      "I focus on clear communication, maintainable code, and digital experiences that support your goals.",
    data: { role: "Tuyikunde Jackson" },
    image: "/pic1.jpg",
  },
];

const renderableValue = (value, fallback = "") =>
  typeof value === "string" || typeof value === "number"
    ? value
    : fallback;

const settingValue = (settings, key, fallback) =>
  renderableValue(
    settings[key] || settings[key.toLowerCase()],
    fallback
  );

export default function HomeCard() {
  const [settings, setSettings] = useState({});
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [testimonials, setTestimonials] = useState(
    FALLBACK_TESTIMONIALS
  );
  const [contentUnavailable, setContentUnavailable] =
    useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const [
          settingsResponse,
          servicesResponse,
          testimonialsResponse,
        ] = await Promise.all([
          APIsRequestService.GetPortfolioSettingsAPI(),
          APIsRequestService.GetPublicContentAPI("services", {
            limit: 3,
          }),
          APIsRequestService.GetPublicContentAPI("testimonials", {
            limit: 6,
          }),
        ]);

        if (
          !settingsResponse.ok ||
          !servicesResponse.ok ||
          !testimonialsResponse.ok
        ) {
          throw new Error("Portfolio content is unavailable");
        }

        const [
          settingsPayload,
          servicesPayload,
          testimonialsPayload,
        ] = await Promise.all([
          settingsResponse.json(),
          servicesResponse.json(),
          testimonialsResponse.json(),
        ]);

        if (!active) return;

        setSettings(settingsPayload.data || {});

        setServices(
          servicesPayload.data?.items?.length
            ? servicesPayload.data.items
            : FALLBACK_SERVICES
        );

        setTestimonials(
          testimonialsPayload.data?.items?.length
            ? testimonialsPayload.data.items
            : FALLBACK_TESTIMONIALS
        );
      } catch {
        if (active) {
          setContentUnavailable(true);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pb-16 pt-8 sm:pt-12 md:min-h-[calc(100vh-104px)] md:px-16 md:py-12">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 md:min-h-[calc(100vh-128px)] md:grid-cols-2 md:gap-12">
          {/* Hero Content */}
          <div className="order-2 space-y-6 pb-8 md:order-1 md:pb-0">
            {contentUnavailable && <PublicDataNotice />}

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              Full-Stack Software Developer
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
              {settingValue(
                settings,
                "heroTitle",
                "Crafting Digital Stories"
              )}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
              {settingValue(
                settings,
                "heroDescription",
                "I’m a Full-Stack Developer delivering modern, responsive, and elegant web applications that elevate your brand online."
              )}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                to="/projects"
                className="rounded-full bg-green-600 px-7 py-3.5 text-center font-bold text-white transition hover:bg-green-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-200"
              >
                {settingValue(
                  settings,
                  "primaryCta",
                  "View Projects"
                )}
              </Link>

              <Link
                to="/contact-me"
                className="rounded-full border-2 border-green-600 px-7 py-3.5 text-center font-bold text-green-700 transition hover:bg-green-600 hover:text-white focus:outline-none focus:ring-4 focus:ring-green-200"
              >
                {settingValue(
                  settings,
                  "secondaryCta",
                  "Contact Me"
                )}
              </Link>
            </div>
          </div>

          {/* Profile Image Section */}
          <div className="order-1 flex items-center justify-center py-5 md:order-2 md:py-0">
            {/* Background Glow */}
            <div className="pointer-events-none absolute h-52 w-52 rounded-full bg-green-400/20 blur-[70px] md:h-80 md:w-80" />

            <div className="group relative">
              {/* Rotating Dotted Circle */}
              <div
                className="pointer-events-none absolute -inset-4 z-0 animate-[spin_20s_linear_infinite] rounded-full border-2 border-dashed border-green-500/30 motion-reduce:animate-none md:-inset-6"
                aria-hidden="true"
              />

              {/* Profile Image */}
              <div className="relative z-10 h-52 w-52 overflow-hidden rounded-full border-[6px] border-white shadow-[0_20px_50px_rgba(0,0,0,.15)] ring-1 ring-green-100 transition-transform duration-500 motion-safe:group-hover:rotate-1 motion-safe:group-hover:scale-[1.02] sm:h-64 sm:w-64 md:h-[400px] md:w-[400px] lg:h-[450px] lg:w-[450px]">
                <img
                  src={settingValue(
                    settings,
                    "heroImage",
                    "/pic1.jpg"
                  )}
                  alt={settingValue(
                    settings,
                    "profileName",
                    "Tuyikunde Jackson"
                  )}
                  className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                />
              </div>

              {/* Floating Laptop Icon */}
              <div
                className="absolute -bottom-2 -right-2 z-20 rounded-2xl border border-gray-50 bg-white p-2.5 shadow-xl md:bottom-4 md:right-4 md:p-4"
                aria-hidden="true"
              >
                <span className="select-none text-3xl md:text-5xl">
                  💻
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-green-50/60 px-6 py-20 md:px-16">
        <div className="mx-auto mb-12 max-w-7xl text-center">
          <h2 className="text-3xl font-bold md:text-5xl">
            {settingValue(
              settings,
              "servicesTitle",
              "Services I Offer"
            )}
          </h2>

          <p className="mt-3 text-gray-600">
            {settingValue(
              settings,
              "servicesDescription",
              "Building modern solutions tailored to your needs"
            )}
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {services.map((service) => {
            const data = service.data || {};

            const icon = renderableValue(data.icon, "✦");

            const description = renderableValue(
              data.description,
              renderableValue(
                service.excerpt,
                "High-quality solutions using modern technologies tailored to your project."
              )
            );

            return (
              <article
                key={service._id}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-green-600 text-3xl text-white">
                  {typeof icon === "string" &&
                  /^https?:\/\//.test(icon) ? (
                    <img
                      src={icon}
                      alt=""
                      className="h-9 w-9"
                    />
                  ) : (
                    icon
                  )}
                </div>

                <h3 className="mb-3 text-2xl font-bold">
                  {renderableValue(service.title, "Service")}
                </h3>

                <p className="text-gray-600">
                  {description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialSection
        settings={settings}
        testimonials={testimonials}
      />
    </div>
  );
}

function TestimonialSection({ settings, testimonials }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (testimonials.length < 2) return undefined;

    const interval = setInterval(() => {
      setCurrent(
        (value) => (value + 1) % testimonials.length
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const item =
    testimonials[current] || FALLBACK_TESTIMONIALS[0];

  const data = item.data || {};

  const quote = renderableValue(
    data.quote || data.message || item.excerpt,
    "From start to finish, the experience was smooth and professional."
  );

  const name = renderableValue(
    data.name || item.title,
    "Client"
  );

  const contact = renderableValue(
    data.email || data.role || data.company,
    "Client"
  );

  const image = renderableValue(
    item.image || data.image,
    "/pic1.jpg"
  );

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto mb-10 max-w-7xl text-center">
        <h2 className="text-3xl font-bold md:text-5xl">
          {settingValue(
            settings,
            "testimonialsTitle",
            "What Clients Say"
          )}
        </h2>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-16">
          {/* Testimonial Image */}
          <div className="h-64 w-64 overflow-hidden rounded-2xl shadow-xl md:h-80 md:w-80">
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Testimonial Content */}
          <div className="relative flex-1 rounded-3xl bg-green-50 p-8 shadow-lg">
            <span
              className="absolute -left-1 -top-6 text-6xl text-green-600"
              aria-hidden="true"
            >
              “
            </span>

            <p className="text-lg italic text-gray-700">
              {quote}
            </p>

            <div className="mt-6 text-right">
              <p className="font-bold text-gray-900">
                {name}
              </p>

              <p className="text-sm text-green-700">
                {contact}
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        {testimonials.length > 1 && (
          <div className="mt-8 flex justify-center gap-3">
            {testimonials.map((testimonial, index) => (
              <button
                type="button"
                key={testimonial._id}
                onClick={() => setCurrent(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === current}
                className={`h-3 rounded-full transition-all ${
                  index === current
                    ? "w-10 bg-green-600"
                    : "w-3 bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
