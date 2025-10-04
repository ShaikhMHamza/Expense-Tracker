import { useContext, useState } from "react";
import ExpenseContext from "../../context/ExpenseContext";
import styles from "./ExpenseForm.module.css"; // ✅ using CSS Module

const ExpenseForm = () => {
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { addExpense } = useContext(ExpenseContext);

  const addExpenseHandler = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!expenseTitle.trim() || !expenseAmount.trim()) {
      setErrorMessage("Please provide both a title and an amount for your expense.");
      return;
    }

    const amountValue = parseFloat(expenseAmount);
    if (isNaN(amountValue)) {
      setErrorMessage("Please enter a valid number for the amount.");
      return;
    }
    if (amountValue <= 0) {
      setErrorMessage("Please enter an amount greater than zero.");
      return;
    }
    if (amountValue > 100000) {
      setErrorMessage("Expense amount seems too high. Please verify.");
      return;
    }

    addExpense(expenseTitle.trim(), amountValue);

    setExpenseTitle("");
    setExpenseAmount("");
  };

  return (
    <div className={styles.expenseForm}>
      <h3 className={styles.formTitle}>Add New Expense</h3>
      <hr className={styles.formDivider} />

      <form onSubmit={addExpenseHandler} className={styles.formGroup}>
        <input
          value={expenseTitle}
          onChange={(e) => setExpenseTitle(e.target.value)}
          type="text"
          placeholder="What did you spend on?"
        />
        <input
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
          type="number"
          step="0.01"
          placeholder="Amount Spent"
        />
        <button type="submit">Add Expense</button>
      </form>

      {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}
    </div>
  );
};

export default ExpenseForm;
