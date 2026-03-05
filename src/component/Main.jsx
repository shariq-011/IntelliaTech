import React from "react";
import { useState } from "react";
import New_Expense from "./New_Expense";
import Expenses_table from "./Expenses_table";

function Main() {

  return (
    <div className="grid grid-cols-12 gap-4 w-[80%] m-auto p-4">
      <div className="col-span-6 bg-rose-500 p-4 rounded-md">
        <Expenses_table />
      </div>

      <div className="col-span-2 w-[350px] bg-orange-300 p-4 rounded-md">
        <New_Expense/>
      </div>
    </div>
  );
}

export default Main;
