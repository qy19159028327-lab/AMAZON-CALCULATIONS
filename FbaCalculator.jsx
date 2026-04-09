/**
 * @file FbaCalculator.jsx
 * @description A comprehensive Amazon FBA/FBM Profit Calculator (2026 standards) built with React and Tailwind CSS.
 *
 * CORE UI/UX RULES:
 * 1. Free Typing: All numerical inputs must be freely typeable. NO up/down arrows or step spinners.
 * 2. Tailwind Input Style: All editable fields MUST use: 'bg-blue-50 border border-blue-300 focus:outline-none focus:border-blue-500 rounded-md text-gray-900'.
 * 3. No extra "Editable" text labels. Suffix units ($, RMB, cm, kg) should be absolutely positioned inside the right side of the input.
 *
 * 2026 AMAZON BUSINESS LOGIC CONSTANTS:
 * - FBA Storage Fees (per cubic foot): Non-peak (Jan-Sep) = $0.78, Peak (Oct-Dec) = $2.40
 * - Default Fees: Ad Fee = 20%, Return Cost = 8%
 * - Referral Fees: Standard = 15%, Electronics = 8%, Clothing = 17%
 * - VAT Rates: US = 0%, UK = 20%, DE = 19%, FR = 20%, ES = 21%, IT = 22%
 */

import React, { useEffect, useState } from 'react';
// import { PieChart, Pie, Cell, Tooltip } from 'recharts'; // Suggesting Codex to use Recharts

export const CALCULATOR_CONSTANTS = {
  storageFeesPerCubicFoot: {
    nonPeak: 0.78,
    peak: 2.4,
  },
  defaultFees: {
    adFeeRate: 0.2,
    returnCostRate: 0.08,
  },
  referralFees: {
    standard: 0.15,
    electronics: 0.08,
    clothing: 0.17,
  },
  vatRates: {
    US: 0,
    UK: 0.2,
    DE: 0.19,
    FR: 0.2,
    ES: 0.21,
    IT: 0.22,
  },
};

const INPUT_CLASSNAME =
  'w-full appearance-none bg-blue-50 border border-blue-300 focus:outline-none focus:border-blue-500 rounded-md text-gray-900';

export default function FbaCalculator() {
  const [calculatorConfig, setCalculatorConfig] = useState(CALCULATOR_CONSTANTS);

  useEffect(() => {
    setCalculatorConfig(CALCULATOR_CONSTANTS);
  }, []);

  return (
    <div className="p-6">
      <div className="rounded-xl border border-blue-100 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Amazon FBA/FBM Profit Calculator</h2>
        <p className="mt-2 text-sm text-gray-600">
          2026 constants loaded for storage fees, default fees, referral fees, and VAT.
        </p>

        <div className="mt-4 relative max-w-xs">
          <input
            type="text"
            value={calculatorConfig.defaultFees.adFeeRate * 100}
            readOnly
            className={`${INPUT_CLASSNAME} pr-12 px-3 py-2`}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500">
            %
          </span>
        </div>
      </div>
    </div>
  );
}
