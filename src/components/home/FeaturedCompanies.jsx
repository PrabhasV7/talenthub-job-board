import companies from "../../data/companies";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import CompanyCard from "./CompanyCard";

const FeaturedCompanies = () => {
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <SectionTitle
          title="Featured Companies"
          subtitle="Top employers hiring now."
        />

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {companies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedCompanies;