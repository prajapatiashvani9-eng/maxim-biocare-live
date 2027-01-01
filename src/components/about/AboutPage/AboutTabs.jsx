import { Link, useLocation } from "react-router-dom";
import { Building2, Users } from "lucide-react";

const AboutTabs = () => {
  const location = useLocation();

  const tabs = [
    {
      name: "About Us",
      sub: "Company",
      path: "/about-us",
      icon: Building2,
    },
    {
      name: "About Me",
      sub: "Leadership",
      path: "/about-me",
      icon: Users,
    },
  ];

  return (
    <section className="relative bg-slate-950 px-4 pb-2 pt-24 sm:px-8 sm:pt-28 lg:px-10">
      <div className="mx-auto flex max-w-7xl justify-center sm:justify-start">
        <div className="grid w-full max-w-sm grid-cols-2 gap-1.5 rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-xl sm:inline-flex sm:w-auto sm:max-w-none">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            const Icon = tab.icon;

            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 active:scale-95 sm:px-7 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? "btn-glass-emerald text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={15} className="shrink-0" />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutTabs;
