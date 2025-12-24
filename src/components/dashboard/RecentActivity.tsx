import React from "react";
import { Transaction } from "../../services/dashboard.service";
import { formatCurrency } from "../../utils/formatters";

interface RecentActivityProps {
  transactions: Transaction[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ transactions }) => {
  const lastFive = transactions.slice(-5);

  const getActionClasses = (action: Transaction["action"]) => {
    if (action === "Buy") return "bg-green-500/20 text-green-500";
    if (action === "Sell") return "bg-red-500/20 text-red-500";
    return "bg-white/10 text-white/70";
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-3">
      <h2 className="mb-4 text-xl font-semibold text-white">Recent Activity</h2>

      {lastFive.length === 0 ? (
        <div className="text-center text-sm text-white/70">No recent activity</div>
      ) : (
        <div className="flex flex-col">
          {lastFive.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between py-2 px-2 border-b border-white/5 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-1">
                {tx.icon && (
                  <img src={tx.icon} alt={tx.symbol} className="w-5 h-5 object-contain" />
                )}
                <div className="flex flex-col gap-1">
                  <span className={`w-fit px-2 py-1 rounded text-sm ${getActionClasses(tx.action)}`}>
                    {tx.action}
                  </span>
                  <span className="text-sm text-white/70">
                    {tx.date} {tx.time}
                  </span>
                </div>
              </div>

              <div className={`text-right text-sm font-medium ${tx.action === "Buy" ? "text-red-500" : "text-green-500" }`}>
                {tx.action === "Sell" ? "+" : "-"}{formatCurrency(tx.total)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
