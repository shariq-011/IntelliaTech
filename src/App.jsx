import { useEffect, useState } from "react";
import Header from "./component/header";
import Main from "./component/Main";
import ExpenseContext from "./hook/ExpenseContext";

function App() {
const [expenseData, setExpenseData] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenseData));
  }, [expenseData]);


  return (
    <ExpenseContext.Provider value={{ expenseData, setExpenseData }}>
      <h1 className="text-3xl text-center font-bold font-serif">
        Expense Tracker
      </h1>

      <Header />

      <Main />
    </ExpenseContext.Provider>
  );
}

export default App;
