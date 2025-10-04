import { useContext, useState } from "react";
import ExpenseContext from "../../context/ExpenseContext";
import styles from "./IncomeForm.module.css";

const IncomeForm = () => {
  const [incomeTitle, setIncomeTitle] = useState("");
  const [incomeAmount, setIncomeAmount] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { addIncome } = useContext(ExpenseContext);

  const handleAddIncome = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!incomeTitle.trim() || !incomeAmount.trim()) {
      setErrorMessage("Please enter both a description and amount.");
      return;
    }

    const amountValue = parseFloat(incomeAmount);
    if (isNaN(amountValue) || amountValue <= 0) {
      setErrorMessage("Enter a valid positive number for income amount.");
      return;
    }

    if (amountValue > 1000000) {
      setErrorMessage("Income amount seems too large — please verify.");
      return;
    }

    // ✅ Match your context function signature: (amount, description)
    addIncome(amountValue, incomeTitle.trim());

    // Reset form
    setIncomeTitle("");
    setIncomeAmount("");
  };

  return (
    <div className={styles.incomeForm}>
      <h3 className={styles.formTitle}>Add New Income</h3>
      <hr className={styles.formDivider} />

      <form onSubmit={handleAddIncome} className={styles.formGroup}>
        <input
          value={incomeTitle}
          onChange={(e) => setIncomeTitle(e.target.value)}
          type="text"
          placeholder="Income Source"
        />
        <input
          value={incomeAmount}
          onChange={(e) => setIncomeAmount(e.target.value)}
          type="number"
          step="0.01"
          placeholder="Amount Received"
        />
        <button type="submit">Add Income</button>
      </form>

      {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}
    </div>
  );
};

export default IncomeForm;
