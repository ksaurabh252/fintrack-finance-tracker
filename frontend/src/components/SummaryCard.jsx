// Reusable card component for displaying summary stats
// Used in dashboard for income, expense, balance cards

const SummaryCard = ({ title, amount, icon, bgColor, textColor }) => {
  // Format number as currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className={`${bgColor} rounded-lg shadow-md p-6`}>
      <div className="flex items-center justify-between">
        {/* Left side - title and amount */}
        <div>
          <p className={`text-sm font-medium ${textColor} opacity-80`}>
            {title}
          </p>
          <p className={`text-2xl font-bold ${textColor} mt-1`}>
            {formatCurrency(amount)}
          </p>
        </div>

        {/* Right side - icon */}
        <div className={`text-4xl ${textColor} opacity-80`}>{icon}</div>
      </div>
    </div>
  );
};

export default SummaryCard;
