import {
  Briefcase,
  Building2,
  Users,
} from "lucide-react";

import Container from "../common/Container";
import HeroSearch from "./HeroSearch";
import googleLogo from "../../assets/images/companies/google.svg";
import microsoftLogo from "../../assets/images/companies/microsoft.svg";
import amazonLogo from "../../assets/images/companies/amazon.svg";
import adobeLogo from "../../assets/images/companies/adobe.svg";
import netflixLogo from "../../assets/images/companies/netflix.svg";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-24">
      <Container>

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            🚀 #1 Job Portal for Software Engineers
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Find Your
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {" "}Dream Career
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Explore thousands of software engineering opportunities
            from top companies across India and around the world.
          </p>

          <div className="mt-12">
            <HeroSearch />
          </div>

          {/* Statistics */}
            <div className="mt-16">
            <p className="mb-8 text-sm font-semibold uppercase tracking-widest text-slate-500">
                Trusted by Leading Companies
            </p>

            <div className="flex flex-wrap items-center justify-center gap-10 opacity-80">

                <img src={googleLogo} alt="Google" className="h-10 object-contain" />

                <img src={microsoftLogo} alt="Google" className="h-10 object-contain" />

                <img src={amazonLogo} alt="Google" className="h-10 object-contain" />

               <img src={adobeLogo} alt="Google" className="h-10 object-contain" />

                <img src={netflixLogo} alt="Google" className="h-10 object-contain" />

            </div>
            </div>



          <div className="mt-16 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <Briefcase
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-4 text-3xl font-bold">
                10K+
              </h3>

              <p className="mt-2 text-slate-500">
                Active Jobs
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <Building2
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-4 text-3xl font-bold">
                500+
              </h3>

              <p className="mt-2 text-slate-500">
                Companies
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <Users
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-4 text-3xl font-bold">
                25K+
              </h3>

              <p className="mt-2 text-slate-500">
                Job Seekers
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Hero;