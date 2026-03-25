import { useForm } from "react-hook-form";
import { useState } from "react";
import "./ExpenseForm.css";
import { useMutation } from "@tanstack/react-query";

export default function ExpenseForm() {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  const [selectedFile, setSelectedFile] = useState(null);

  const onSubmit = (data) => {
  mutate({ ...data, selectedFile });
};



  const currency = watch("currency");

  const addExpense = async (data) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to add expense");
  }

  return response.json();
};

const { mutate, isPending, isSuccess, isError, reset: resetMutation } = useMutation({
  mutationFn: addExpense,
  onSuccess: () => {
    alert("Expense added successfully ✅");
    reset();
    setSelectedFile(null);
    setTimeout(() => resetMutation(), 2000);
  },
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
                {...register("exchangeRate", { required: "Exchange Rate is required" })}
                disabled={currency === "PKR"}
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
  {isPending ? "Submitting..." : "Add Expense"}
</button>

{isSuccess && <p style={{ color: "green" }}>Expense Added Successfully ✅</p>}
{isError && <p style={{ color: "red" }}>Something went wrong ❌</p>}
        </form>
      </div>
    </div>
  );
}