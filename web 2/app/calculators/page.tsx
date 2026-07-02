"use client";
import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { fmtKES, pctStr, amortMonthly } from "@/lib/data";

type CalcTab = "mortgage" | "affordability" | "yield" | "costs";

export default function CalculatorsPage() {
  const router = useRouter();
  const goHome = () => router.push("/");
  const goHub = () => router.push("/knowledge-hub");
  const goDirectory = () => router.push("/directory");

  const [calcTab, setCalcTab] = useState<CalcTab>("mortgage");
  const [mPrice, setMPrice] = useState(12000000);
  const [mDeposit, setMDeposit] = useState(20);
  const [mRate, setMRate] = useState(13.5);
  const [mTerm, setMTerm] = useState(20);
  const [aIncome, setAIncome] = useState(250000);
  const [aDebts, setADebts] = useState(30000);
  const [aRate, setARate] = useState(13.5);
  const [aTerm, setATerm] = useState(20);
  const [yPrice, setYPrice] = useState(9000000);
  const [yRent, setYRent] = useState(75000);
  const [yCosts, setYCosts] = useState(120000);
  const [yVacancy, setYVacancy] = useState(8);
  const [tPrice, setTPrice] = useState(12000000);
  const [tLocation, setTLocation] = useState<"urban" | "rural">("urban");

  const setNum = (setter: (n: number) => void) => (v: string) => {
    const n = parseFloat(String(v).replace(/[^0-9.]/g, ""));
    setter(isNaN(n) ? 0 : n);
  };
  const onMPrice = (e: FormEvent<HTMLInputElement>) =>setNum(setMPrice)(e.currentTarget.value);
  const onMPriceRange = (e: FormEvent<HTMLInputElement>) =>setMPrice(+e.currentTarget.value);
  const onMDeposit = (e: FormEvent<HTMLInputElement>) =>setMDeposit(+e.currentTarget.value);
  const onMRate = (e: FormEvent<HTMLInputElement>) =>setMRate(+e.currentTarget.value);
  const onMTerm = (e: FormEvent<HTMLInputElement>) =>setMTerm(+e.currentTarget.value);
  const onAIncome = (e: FormEvent<HTMLInputElement>) =>setNum(setAIncome)(e.currentTarget.value);
  const onADebts = (e: FormEvent<HTMLInputElement>) =>setNum(setADebts)(e.currentTarget.value);
  const onARate = (e: FormEvent<HTMLInputElement>) =>setARate(+e.currentTarget.value);
  const onATerm = (e: FormEvent<HTMLInputElement>) =>setATerm(+e.currentTarget.value);
  const onYPrice = (e: FormEvent<HTMLInputElement>) =>setNum(setYPrice)(e.currentTarget.value);
  const onYRent = (e: FormEvent<HTMLInputElement>) =>setNum(setYRent)(e.currentTarget.value);
  const onYCosts = (e: FormEvent<HTMLInputElement>) =>setNum(setYCosts)(e.currentTarget.value);
  const onYVacancy = (e: FormEvent<HTMLInputElement>) =>setYVacancy(+e.currentTarget.value);
  const onTPrice = (e: FormEvent<HTMLInputElement>) =>setNum(setTPrice)(e.currentTarget.value);
  const setTUrban = () => setTLocation("urban");
  const setTRural = () => setTLocation("rural");

  const isMortgage = calcTab === "mortgage";
  const isAfford = calcTab === "affordability";
  const isYield = calcTab === "yield";
  const isCosts = calcTab === "costs";

  const calcTabs = (["mortgage", "affordability", "yield", "costs"] as CalcTab[]).map((k) => {
    const active = calcTab === k;
    const label = { mortgage: "Mortgage", affordability: "Affordability", yield: "Rental Yield", costs: "Transaction Costs" }[k];
    return { key: k, active, onClick: () => setCalcTab(k), label, bg: active ? "#02095B" : "#FFFFFF", fg: active ? "#FFFFFF" : "#3A4550", bd: active ? "#02095B" : "#C2D2E8" };
  });

  // MORTGAGE
  const mDepositAmt = (mPrice * mDeposit) / 100;
  const mLoan = Math.max(0, mPrice - mDepositAmt);
  const mMonthly = amortMonthly(mLoan, mRate, mTerm);
  const mTotal = mMonthly * mTerm * 12;
  const mInterest = mTotal - mLoan;
  const mPrincipalPctBarNum = mTotal > 0 ? (mLoan / mTotal) * 100 : 0;
  const mPrincipalPctBar = mPrincipalPctBarNum.toFixed(1) + "%";
  const mInterestPctBar = (100 - mPrincipalPctBarNum).toFixed(1) + "%";
  const mPriceStr = fmtKES(mPrice);
  const mDepositAmtStr = fmtKES(mDepositAmt);
  const mLoanStr = fmtKES(mLoan);
  const mMonthlyStr = fmtKES(mMonthly);
  const mTotalStr = fmtKES(mTotal);
  const mInterestStr = fmtKES(mInterest);

  // AFFORDABILITY
  const aCapacity = Math.max(0, aIncome * 0.35 - aDebts);
  const rA = aRate / 100 / 12;
  const nA = aTerm * 12;
  const aBorrow = rA === 0 ? aCapacity * nA : (aCapacity * (Math.pow(1 + rA, nA) - 1)) / (rA * Math.pow(1 + rA, nA));
  const aPropertyWith20 = aBorrow / 0.8;
  const aIncomeStr = fmtKES(aIncome);
  const aDebtsStr = fmtKES(aDebts);
  const aCapacityStr = fmtKES(aCapacity);
  const aBorrowStr = fmtKES(aBorrow);
  const aPropertyStr = fmtKES(aPropertyWith20);

  // RENTAL YIELD
  const yAnnualRent = yRent * 12;
  const yEffectiveRent = yAnnualRent * (1 - yVacancy / 100);
  const yGross = yPrice > 0 ? (yAnnualRent / yPrice) * 100 : 0;
  const yNet = yPrice > 0 ? ((yEffectiveRent - yCosts) / yPrice) * 100 : 0;
  const yMonthlyNet = (yEffectiveRent - yCosts) / 12;
  const yPriceStr = fmtKES(yPrice);
  const yRentStr = fmtKES(yRent);
  const yCostsStr = fmtKES(yCosts);
  const yGrossStr = pctStr(yGross);
  const yNetStr = pctStr(yNet);
  const yAnnualRentStr = fmtKES(yAnnualRent);
  const yMonthlyNetStr = fmtKES(yMonthlyNet);

  // TRANSACTION COSTS
  const tStampRateNum = tLocation === "urban" ? 4 : 2;
  const tStamp = (tPrice * tStampRateNum) / 100;
  const tLegal = tPrice * 0.015;
  const tValuation = tPrice * 0.0025;
  const tRegistration = 20000;
  const tTotal = tStamp + tLegal + tValuation + tRegistration;
  const tPriceStr = fmtKES(tPrice);
  const tStampStr = fmtKES(tStamp);
  const tStampRate = tStampRateNum + "%";
  const tLegalStr = fmtKES(tLegal);
  const tValuationStr = fmtKES(tValuation);
  const tRegistrationStr = fmtKES(tRegistration);
  const tTotalStr = fmtKES(tTotal);
  const tUrbanBg = tLocation === "urban" ? "#02095B" : "#FFFFFF";
  const tUrbanFg = tLocation === "urban" ? "#FFFFFF" : "#3A4550";
  const tUrbanBd = tLocation === "urban" ? "#02095B" : "#C2D2E8";
  const tRuralBg = tLocation === "rural" ? "#02095B" : "#FFFFFF";
  const tRuralFg = tLocation === "rural" ? "#FFFFFF" : "#3A4550";
  const tRuralBd = tLocation === "rural" ? "#02095B" : "#C2D2E8";

  return (
    <div className="pg">
<section style={{position: "relative", background: "#02095B", color: "#F4F8FE", overflow: "hidden"}}>
  <div style={{position: "absolute", inset: "0", background: "radial-gradient(120% 90% at 82% 0%,rgba(26,44,195,.42),transparent 55%)"}}></div>
  <div className="hero-pad" style={{position: "relative", maxWidth: "1180px", margin: "0 auto", paddingTop: "48px", paddingBottom: "44px"}}>
    <div style={{fontSize: "12px", letterSpacing: ".6px", color: "#8E9BD0", marginBottom: "18px"}}>
      <span className="opp-link" onClick={goHome} style={{color: "#8E9BD0"}}>
        Home
      </span>
      /
      <span className="opp-link" onClick={goHub} style={{color: "#8E9BD0"}}>
        Resources
      </span>
      /
      <span style={{color: "#CAD4F2"}}>
        Calculators
      </span>
    </div>
    <div style={{display: "inline-flex", alignItems: "center", gap: "9px", color: "#A5D7FC", fontSize: "12px", letterSpacing: "2.6px", marginBottom: "18px"}}>
      <span style={{width: "26px", height: "1px", background: "#1A2CC3"}}></span>
      REAL ESTATE CALCULATORS
    </div>
    <h1 className="hero-h1" style={{margin: "0", color: "#FFFFFF", fontWeight: "800", lineHeight: "1.03", letterSpacing: "-.6px", maxWidth: "720px"}}>
      Run the numbers before you commit.
    </h1>
    <p style={{margin: "18px 0 0", color: "#CAD4F2", fontSize: "clamp(15px,1.6vw,18px)", lineHeight: "1.55", maxWidth: "580px"}}>
      Estimate mortgage repayments, what you can afford, rental yield and transaction costs — tuned for the Kenyan market. Then talk to a vetted expert to make it real.
    </p>
  </div>
</section>
<div className="pad-x" style={{background: "#EAF1FB", borderBottom: "1px solid #D7E3F4", position: "sticky", top: "70px", zIndex: "30"}}>
  <div style={{maxWidth: "1180px", margin: "0 auto", display: "flex", gap: "8px", overflowX: "auto", paddingTop: "14px", paddingBottom: "14px"}}>
    {calcTabs.map((t, __i) => (
      <React.Fragment key={__i}>
        <span className="opp-tab" onClick={t.onClick} style={{whiteSpace: "nowrap", padding: "10px 18px", borderRadius: "999px", fontSize: "13.5px", fontWeight: "600", letterSpacing: ".3px", cursor: "pointer", border: `1px solid ${t.bd}`, background: t.bg, color: t.fg}}>
          {t.label}
        </span>
      </React.Fragment>
    ))}
  </div>
</div>
<section className="sec-pad" style={{maxWidth: "1180px", margin: "0 auto"}}>
  {isMortgage && (
    <>
      <div className="calc-grid" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", alignItems: "start"}}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "28px 30px"}}>
          <h2 style={{margin: "0 0 4px", fontSize: "20px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.2px"}}>
            Mortgage repayment
          </h2>
          <p style={{margin: "0 0 22px", fontSize: "13.5px", color: "#7484AE"}}>
            Estimate your monthly payment and total cost of borrowing.
          </p>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            PROPERTY PRICE
          </label>
          <input type="text" value={mPriceStr} onInput={onMPrice} style={{width: "100%", margin: "7px 0 8px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <input type="range" min="1000000" max="60000000" step="500000" value={mPrice} onInput={onMPriceRange} style={{width: "100%", accentColor: "#1A2CC3", marginBottom: "20px"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`DEPOSIT — ${mDeposit}%`}
          </label>
          <input type="range" min="0" max="60" step="1" value={mDeposit} onInput={onMDeposit} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 6px"}} />
          <div style={{fontSize: "13px", color: "#5C665F", marginBottom: "18px"}}>
            {`${mDepositAmtStr} down · borrowing ${mLoanStr}`}
          </div>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`INTEREST RATE — ${mRate}%`}
          </label>
          <input type="range" min="5" max="25" step="0.25" value={mRate} onInput={onMRate} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 20px"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`TERM — ${mTerm} years`}
          </label>
          <input type="range" min="5" max="30" step="1" value={mTerm} onInput={onMTerm} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 0"}} />
        </div>
        <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "30px 32px"}}>
          <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2px", marginBottom: "8px"}}>
            ESTIMATED MONTHLY REPAYMENT
          </div>
          <div style={{fontSize: "44px", fontWeight: "800", color: "#fff", letterSpacing: "-1px", lineHeight: "1"}}>
            {mMonthlyStr}
          </div>
          <div style={{fontSize: "13px", color: "#8E9BD0", marginTop: "6px"}}>
            {`per month over ${mTerm} years`}
          </div>
          <div style={{height: "1px", background: "#1E2A78", margin: "24px 0"}}></div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Amount borrowed
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {mLoanStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Total interest
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {mInterestStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "18px"}}>
            <span>
              Total repayable
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {mTotalStr}
            </span>
          </div>
          <div style={{fontSize: "11px", color: "#8E9BD0", letterSpacing: "1px", marginBottom: "8px"}}>
            PRINCIPAL VS INTEREST
          </div>
          <div style={{display: "flex", height: "14px", borderRadius: "7px", overflow: "hidden", background: "#1E2A78"}}>
            <div style={{width: mPrincipalPctBar, background: "#A5D7FC"}}></div>
            <div style={{width: mInterestPctBar, background: "#4A5CD0"}}></div>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", marginTop: "10px", fontSize: "12px", color: "#CAD4F2"}}>
            <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
              <span style={{width: "9px", height: "9px", borderRadius: "2px", background: "#A5D7FC"}}></span>
              Principal
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "6px"}}>
              <span style={{width: "9px", height: "9px", borderRadius: "2px", background: "#4A5CD0"}}></span>
              Interest
            </span>
          </div>
          <button className="opp-btn" onClick={goDirectory} style={{width: "100%", marginTop: "24px", padding: "14px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700"}}>
            Find a mortgage advisor
          </button>
        </div>
      </div>
    </>
  )}
  {isAfford && (
    <>
      <div className="calc-grid" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", alignItems: "start"}}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "28px 30px"}}>
          <h2 style={{margin: "0 0 4px", fontSize: "20px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.2px"}}>
            What can you afford?
          </h2>
          <p style={{margin: "0 0 22px", fontSize: "13.5px", color: "#7484AE"}}>
            Based on the common guideline of ~35% of net monthly income toward repayments.
          </p>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            NET MONTHLY INCOME
          </label>
          <input type="text" value={aIncomeStr} onInput={onAIncome} placeholder="KES 250,000" style={{width: "100%", margin: "7px 0 20px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            EXISTING MONTHLY DEBT REPAYMENTS
          </label>
          <input type="text" value={aDebtsStr} onInput={onADebts} placeholder="KES 30,000" style={{width: "100%", margin: "7px 0 20px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`INTEREST RATE — ${aRate}%`}
          </label>
          <input type="range" min="5" max="25" step="0.25" value={aRate} onInput={onARate} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 20px"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`TERM — ${aTerm} years`}
          </label>
          <input type="range" min="5" max="30" step="1" value={aTerm} onInput={onATerm} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 0"}} />
        </div>
        <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "30px 32px"}}>
          <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2px", marginBottom: "8px"}}>
            ESTIMATED PROPERTY BUDGET
          </div>
          <div style={{fontSize: "44px", fontWeight: "800", color: "#fff", letterSpacing: "-1px", lineHeight: "1"}}>
            {aPropertyStr}
          </div>
          <div style={{fontSize: "13px", color: "#8E9BD0", marginTop: "6px"}}>
            assuming a 20% deposit
          </div>
          <div style={{height: "1px", background: "#1E2A78", margin: "24px 0"}}></div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Monthly repayment capacity
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {aCapacityStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2"}}>
            <span>
              Estimated borrowing power
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {aBorrowStr}
            </span>
          </div>
          <div style={{marginTop: "22px", background: "#0A1450", border: "1px solid #1E2A78", borderRadius: "10px", padding: "14px 16px", fontSize: "12.5px", color: "#CAD4F2", lineHeight: "1.55"}}>
            Lenders assess income, credit history and other factors. Use this as a guide, then get a mortgage advisor to confirm.
          </div>
          <button className="opp-btn" onClick={goDirectory} style={{width: "100%", marginTop: "20px", padding: "14px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700"}}>
            Talk to a finance advisor
          </button>
        </div>
      </div>
    </>
  )}
  {isYield && (
    <>
      <div className="calc-grid" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", alignItems: "start"}}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "28px 30px"}}>
          <h2 style={{margin: "0 0 4px", fontSize: "20px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.2px"}}>
            Rental yield
          </h2>
          <p style={{margin: "0 0 22px", fontSize: "13.5px", color: "#7484AE"}}>
            See the gross and net return on an investment property.
          </p>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            PURCHASE PRICE
          </label>
          <input type="text" value={yPriceStr} onInput={onYPrice} style={{width: "100%", margin: "7px 0 20px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            EXPECTED MONTHLY RENT
          </label>
          <input type="text" value={yRentStr} onInput={onYRent} style={{width: "100%", margin: "7px 0 20px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            ANNUAL COSTS (service charge, mgmt, repairs)
          </label>
          <input type="text" value={yCostsStr} onInput={onYCosts} style={{width: "100%", margin: "7px 0 20px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            {`VACANCY ALLOWANCE — ${yVacancy}%`}
          </label>
          <input type="range" min="0" max="30" step="1" value={yVacancy} onInput={onYVacancy} style={{width: "100%", accentColor: "#1A2CC3", margin: "9px 0 0"}} />
        </div>
        <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "30px 32px"}}>
          <div style={{display: "flex", gap: "28px", flexWrap: "wrap"}}>
            <div>
              <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2px", marginBottom: "8px"}}>
                GROSS YIELD
              </div>
              <div style={{fontSize: "40px", fontWeight: "800", color: "#fff", letterSpacing: "-1px", lineHeight: "1"}}>
                {yGrossStr}
              </div>
            </div>
            <div>
              <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2px", marginBottom: "8px"}}>
                NET YIELD
              </div>
              <div style={{fontSize: "40px", fontWeight: "800", color: "#fff", letterSpacing: "-1px", lineHeight: "1"}}>
                {yNetStr}
              </div>
            </div>
          </div>
          <div style={{height: "1px", background: "#1E2A78", margin: "24px 0"}}></div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Gross annual rent
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {yAnnualRentStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2"}}>
            <span>
              Net monthly income
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {yMonthlyNetStr}
            </span>
          </div>
          <button className="opp-btn" onClick={goDirectory} style={{width: "100%", marginTop: "24px", padding: "14px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700"}}>
            Find a property manager
          </button>
        </div>
      </div>
    </>
  )}
  {isCosts && (
    <>
      <div className="calc-grid" style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", alignItems: "start"}}>
        <div style={{background: "#fff", border: "1px solid #D7E3F4", borderRadius: "16px", padding: "28px 30px"}}>
          <h2 style={{margin: "0 0 4px", fontSize: "20px", fontWeight: "700", color: "#0B1030", letterSpacing: "-.2px"}}>
            Transaction costs
          </h2>
          <p style={{margin: "0 0 22px", fontSize: "13.5px", color: "#7484AE"}}>
            Estimate the extra costs on top of the purchase price in Kenya.
          </p>
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            PROPERTY VALUE
          </label>
          <input type="text" value={tPriceStr} onInput={onTPrice} style={{width: "100%", margin: "7px 0 22px", padding: "13px 14px", border: "1px solid #C2D2E8", borderRadius: "8px", fontSize: "15px", fontWeight: "600", color: "#0B1030", background: "#F8FAFF", outline: "none"}} />
          <label style={{fontSize: "11px", letterSpacing: "1.2px", color: "#1A2CC3", fontWeight: "700"}}>
            LOCATION
          </label>
          <div style={{display: "flex", gap: "10px", marginTop: "9px"}}>
            <span onClick={setTUrban} className="opp-tab" style={{flex: "1", textAlign: "center", padding: "12px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600", cursor: "pointer", border: `1px solid ${tUrbanBd}`, background: tUrbanBg, color: tUrbanFg}}>
              Urban (4%)
            </span>
            <span onClick={setTRural} className="opp-tab" style={{flex: "1", textAlign: "center", padding: "12px", borderRadius: "8px", fontSize: "13.5px", fontWeight: "600", cursor: "pointer", border: `1px solid ${tRuralBd}`, background: tRuralBg, color: tRuralFg}}>
              Rural (2%)
            </span>
          </div>
          <div style={{marginTop: "22px", background: "#EAF1FB", border: "1px solid #D7E3F4", borderRadius: "10px", padding: "14px 16px", fontSize: "12.5px", color: "#4B564F", lineHeight: "1.55"}}>
            Stamp duty is 4% of value in urban areas and 2% in rural areas. Legal, valuation and registration fees are estimated and vary by transaction.
          </div>
        </div>
        <div style={{background: "#02095B", color: "#F4F8FE", borderRadius: "16px", padding: "30px 32px"}}>
          <div style={{color: "#A5D7FC", fontSize: "12px", letterSpacing: "2px", marginBottom: "8px"}}>
            ESTIMATED TOTAL COSTS
          </div>
          <div style={{fontSize: "44px", fontWeight: "800", color: "#fff", letterSpacing: "-1px", lineHeight: "1"}}>
            {tTotalStr}
          </div>
          <div style={{fontSize: "13px", color: "#8E9BD0", marginTop: "6px"}}>
            {`on top of the ${tPriceStr} price`}
          </div>
          <div style={{height: "1px", background: "#1E2A78", margin: "24px 0"}}></div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              {`Stamp duty (${tStampRate})`}
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {tStampStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Legal fees (~1.5%)
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {tLegalStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2", marginBottom: "12px"}}>
            <span>
              Valuation (~0.25%)
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {tValuationStr}
            </span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#CAD4F2"}}>
            <span>
              Registration 
              &
               misc.
            </span>
            <span style={{fontWeight: "600", color: "#fff"}}>
              {tRegistrationStr}
            </span>
          </div>
          <button className="opp-btn" onClick={goDirectory} style={{width: "100%", marginTop: "24px", padding: "14px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700"}}>
            Find a conveyancing lawyer
          </button>
        </div>
      </div>
    </>
  )}
  <div style={{marginTop: "26px", padding: "18px 22px", background: "#F8FAFF", border: "1px solid #D7E3F4", borderRadius: "12px", fontSize: "13px", color: "#5C665F", lineHeight: "1.6"}}>
    These calculators provide estimates for guidance only and do not constitute financial or legal advice. Actual figures depend on lender terms, current rates and your specific transaction. Speak to a vetted Oppenhaus expert for tailored advice.
  </div>
</section>
<section className="pad-x" style={{background: "#02095B", paddingTop: "52px", paddingBottom: "52px", textAlign: "center"}}>
  <h2 className="sec-h2" style={{margin: "0", color: "#fff", fontWeight: "700", letterSpacing: "-.4px"}}>
    Numbers look right? Make them real.
  </h2>
  <p style={{margin: "14px auto 0", color: "#CAD4F2", fontSize: "15px", lineHeight: "1.6", maxWidth: "520px"}}>
    Get matched with a vetted finance advisor, valuer or lawyer to turn these estimates into a confident decision.
  </p>
  <div style={{display: "flex", gap: "14px", justifyContent: "center", marginTop: "26px", flexWrap: "wrap"}}>
    <button className="opp-btn" onClick={goDirectory} style={{padding: "14px 26px", borderRadius: "8px", fontSize: "14.5px", fontWeight: "700"}}>
      Find an expert
    </button>
    <button className="opp-btn opp-ghost" onClick={goHub} style={{background: "transparent", color: "#F4F8FE", border: "1px solid #3A4AB8", padding: "13px 26px", borderRadius: "8px", fontSize: "14px", fontWeight: "600"}}>
      Read the guides
    </button>
  </div>
</section>
    </div>
  );
}
