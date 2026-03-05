import React, { useContext } from "react";
import ExpenseContext from "../hook/ExpenseContext";

function Header() {
  const { expenseData } = useContext(ExpenseContext);

  console.log("Hello" + expenseData);

  return (
    <div className="shadow shadow-2xl bg-slate-500 w-[350px] m-auto justify-center items-center p-4 rounded-lg mt-4 mb-4">
      <div>
        <h1 className="text-2xl text-center font-bold font-serif text-green-400">
          Balance : {
            expenseData.reduce((acc, item) => {
              if (item.type === "income") {
                return acc + Number(item.amount);
              } else {
                return acc - Number(item.amount);
              }
            }, 0)
          }
        </h1>
      </div>

      <div className="text-white text-center grid grid-cols-2 gap-4 m-auto justify-center items-center mt-4">
        <div>
          <h1>Total income</h1>
          <p className="text-green-300 font-bold">
            {expenseData.reduce((acc, item) => {
              if (item.type === "income") {
                return acc + Number(item.amount);
              }
              return acc;
            }, 0)}
          </p>
        </div>
        <div>
          <h1>Total expense</h1>
          <p className="text-red-600 font-bold">
            {expenseData.reduce((acc, item) => {
              if (item.type === "expense") {
                return acc + Number(item.amount);
              }
              return acc;
            }, 0)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Header;
