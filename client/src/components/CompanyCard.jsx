const CompanyCard = ({ company }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
      <img
        src={company.logo}
        alt={company.name}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-indigo-600">{company.name}</h3>
      <p className="text-gray-500">{company.address.city}, {company.address.country}</p>
      <p className="text-sm text-gray-400">{company.industry}</p>
    </div>
  );
};

export default CompanyCard;
