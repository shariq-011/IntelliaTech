import React, { useContext, useState } from "react";
import ExpenseContext from "../hook/ExpenseContext";

function New_Expense() {
  const { expenseData, setExpenseData } = useContext(ExpenseContext);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const handleAdd = () => {
    const newExpense = {
      id: Date.now(),
      name: name,
      amount: amount,
      type: type,
    };

    setExpenseData([...expenseData, newExpense]);

    setName("");
    setAmount("");
    setType("expense");
  };

  return (
    <div>
      <h1 className="text-center font-bold">Add New Expense</h1>

      <div className="mt-3">
        <label htmlFor="">Enter type : </label>
        <select
          name="type"
          id="type"
          className="border-2 border-gray-300 rounded-md p-1"
          onChange={(e) => setType(e.target.value)}
        >
          <option value="expense" defaultChecked>
            Expense
          </option>
          <option value="income">Income</option>
        </select>
        <br />
        <br />
      </div>

      <div>
        <label htmlFor="">Name : </label>
        <input
          type="text"
          name="name"
          id="name"
          className="border-2 border-gray-300 rounded-md p-1"
          onChange={(e) => setName(e.target.value)}

        />
        <br /> <br />
        <label htmlFor="">Amount : </label>
        <input
          type="number"
          min={0}
          name="amount"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border-2 border-gray-300 rounded-md p-1"
        />
      </div>

      <div className="text-center">
        <button className="bg-blue-500 mt-3 text-white p-2 rounded-md hover:bg-blue-600" 
        onClick={handleAdd}
        >
          Add Expense
        </button>
      </div>
    </div>
  );
}

export default New_Expense;
