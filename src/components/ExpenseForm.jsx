import { useForm } from "react-hook-form"; 
import { useState } from "react"; 
import "./ExpenseForm.css";
import { useMutation } from "@tanstack/react-query";
import {useReactTable,getCoreRowModel,flexRender,} from "@tanstack/react-table";

export default function ExpenseForm() {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  const [selectedFile, setSelectedFile] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [editingExpenseId, setEditingExpenseId] = useState(null); 
  
  
  
  const onSubmit = (data) => { 
  const expenseData = { 
    ...data, 
    selectedFile: selectedFile?.name || null, 
    id: editingExpenseId || Date.now(),
  };

  if (editingExpenseId) {
    // Update existing expense
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === editingExpenseId ? expenseData : exp))
    );
    setEditingExpenseId(null); // Reset edit mode
  } else {
    // Add new expense
    setExpenses((prev) => [...prev, expenseData]);
  }

  // Reset form and file selection
  reset(); 
  setSelectedFile(null);

  mutate(expenseData); // Send to API
};



  const currency = watch("currency"); //Tracks currency selection

  const addExpense = async (data) => { //Async function for API call
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data), //Converts JS object → JSON
  });

  if (!response.ok) {
    throw new Error("Failed to add expense");
  }

  return response.json(); //Converts response → JS object
};

const { mutate, isPending, isSuccess, isError, reset: resetMutation } = useMutation({//Initializes mutation
  mutationFn: addExpense,
  onSuccess: () => {
    alert("Expense added successfully ✅");
    reset();
    setSelectedFile(null);
    setTimeout(() => resetMutation(), 2000);
  },
});


const columns = [
  {
    header: "Type",
    accessorKey: "type", //Picks value from data
  },
  {
    header: "Category",
    accessorKey: "category",
  },
  {
    header: "Description",
    accessorKey: "description",
  },
  {
  header: "Amount",
  accessorKey: "amount",
  cell: (info) => `Rs. ${info.getValue()}`,
},
  {
    header: "Currency",
    accessorKey: "currency",
  },
  {
    header: "Date",
    accessorKey: "expenseDate",
  },
  {
  header: "File",
  accessorKey: "selectedFile",
},
{
  header: "Actions",
  cell: ({ row }) => (
    <div style={{ display: "flex", gap: "8px" }}>
      <button
        onClick={() => {
          const expense = row.original;
          // Populate form with selected expense
          reset(expense);
          setSelectedFile(expense.selectedFile ? { name: expense.selectedFile } : null);
          setEditingExpenseId(expense.id);
        }}
      >
        Edit
      </button>

      <button
        onClick={() =>
          setExpenses((prev) => prev.filter((e) => e.id !== row.original.id))
        }
      >
        Delete
      </button>
    </div>
  ),
}
];

const table = useReactTable({ // Creates table instance
  data: expenses,
  columns,
  getCoreRowModel: getCoreRowModel(),
});

  return (
    <div className="expense-container">
      <div className="expense-card">
        <h1 className="expense-title">Add New Expense</h1>
        <p className="expense-subtitle">Fill out the details of your expense below</p>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Type & Category */}
          <div className="expense-grid">
            <div>
              <label className="expense-label">Type *</label>
              <select {...register("type", { required: "Type is required" })} className="expense-select">
                <option value="">Select...</option>
                <option value="Travel">Travel</option>
                <option value="Food">Food</option>
                <option value="Office">Office</option>
              </select>
              {errors.type && <p className="expense-error">{errors.type.message}</p>}
            </div>
            <div>
              <label className="expense-label">Category *</label>
              <select {...register("category", { required: "Category is required" })} className="expense-select">
                <option value="">Select...</option>
                <option value="Local">Local</option>
                <option value="International">International</option>
              </select>
              {errors.category && <p className="expense-error">{errors.category.message}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="expense-label">Description *</label>
            <input
              type="text"
              {...register("description", { required: "Description is required" })}
              placeholder="Enter description"
              className="expense-input"
            />
            {errors.description && <p className="expense-error">{errors.description.message}</p>}
          </div>

          {/* Mode & Currency */}
          <div className="expense-grid">
            <div>
              <label className="expense-label">Mode Of Payment *</label>
              <select {...register("modeOfPayment", { required: "Payment mode is required" })} className="expense-select">
                <option value="">Select...</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Online">Online</option>
              </select>
              {errors.modeOfPayment && <p className="expense-error">{errors.modeOfPayment.message}</p>}
            </div>
            <div>
              <label className="expense-label">Currency *</label>
              <select {...register("currency", { required: "Currency is required" })} className="expense-select">
                <option value="">Select...</option>
                <option value="PKR">PKR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
              {errors.currency && <p className="expense-error">{errors.currency.message}</p>}
            </div>
          </div>

          {/* Amount & Exchange Rate */}
          <div className="expense-grid">
            <div>
              <label className="expense-label">Amount *</label>
              <input
                type="number"
                {...register("amount", { required: "Amount is required", min: { value: 1, message: "Amount must be > 0" } })}
                placeholder="Enter amount"
                className="expense-input"
              />
              {errors.amount && <p className="expense-error">{errors.amount.message}</p>}
            </div>
            <div>
              <label className="expense-label">Exchange Rate *</label>
              <input
                type="number"
               {...register("exchangeRate", {
  required: currency !== "PKR" ? "Exchange Rate is required" : false
})} disabled={currency === "PKR"}
  
                placeholder="Enter exchange rate"
                style={{ backgroundColor: currency === "PKR" ? "#e5e7eb" : "#fff9c4" }}
                className="expense-input"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="expense-label">Date of Expense *</label>
            <input
              type="date"
              {...register("expenseDate", { required: "Date is required" })}
              className="expense-input"
            />
            {errors.expenseDate && <p className="expense-error">{errors.expenseDate.message}</p>}
          </div>

          {/* File Upload */}
          <div>
            <label className="expense-label">Upload File</label>
            <div className="expense-file">
              <input type="file" onChange={(e) => setSelectedFile(e.target.files[0])} style={{width: "100%", cursor: "pointer"}} />
              {selectedFile && <p style={{color: "green", fontSize: "12px", marginTop: "5px"}}>Selected: {selectedFile.name}</p>}
            </div>
          </div>

          {/* Submit */}
       <button 
  type="submit" 
  className="expense-button"
  disabled={isPending}
>
  {isPending ? "Submitting..." : editingExpenseId ? "Update Expense" : "Add Expense"}
</button>

{isSuccess && <p style={{ color: "green" }}>Expense Added Successfully ✅</p>}
{isError && <p style={{ color: "red" }}>Something went wrong ❌</p>}
        </form>

{expenses.length > 0 && (
  <div style={{ marginTop: "30px" }}>
    <h2>Expenses List</h2>

    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "14px",
          minWidth: "600px",
        }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{
                    padding: "8px",
                    border: "1px solid #ddd",
                    backgroundColor: "#f3f4f6",
                    textAlign: "left",
                  }}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  style={{
                    padding: "8px",
                    border: "1px solid #ddd",
                    maxWidth: "150px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}
      
       
      </div>
    </div>
  );
}