import React, { useContext } from "react";
import ExpenseContext from "../hook/ExpenseContext";

function Expenses_table() {
  const { expenseData, setExpenseData } = useContext(ExpenseContext);


  console.log(expenseData);

  const deleteExpense = (id) => {
    const updatedData = expenseData.filter((item) => item.id !== id);

    setExpenseData(updatedData);
  };

  return (
    <div>
      <h1 className="text-center font-bold">Expenses</h1>

      <div>
        <table>
          <thead>
            <tr className="text-center border-b">
              <th className="p-2">S.no.</th>
              <th className="p-2">Name</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Type</th>
              <th className="p-2">Delete</th>
            </tr>
          </thead>

          <tbody>
            {expenseData.map((item, index) => (
              <tr key={item.id} className="text-center border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.amount}</td>
                <td className="p-2">{item.type}</td>
                <td className="p-2">
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => deleteExpense(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Expenses_table;
