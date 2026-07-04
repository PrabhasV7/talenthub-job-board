const CompanyCard = ({ company }) => {
  return (
    <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
      <img
        src={company.logo}
        alt={company.name}
        className="mx-auto h-14 object-contain"
      />

      <h3 className="mt-4 text-lg font-bold">
        {company.name}
      </h3>

      <p className="text-slate-500">
        {company.jobs} Open Positions
      </p>
    </div>
  );
};

export default CompanyCard;