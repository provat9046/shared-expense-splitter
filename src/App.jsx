
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./App.css";

function loadData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function App() {
  const [people, setPeople] = useState(() =>
    loadData("split_people")
  );

  const [expenses, setExpenses] = useState(() =>
    loadData("split_expenses")
  );

  useEffect(() => {
    localStorage.setItem("split_people", JSON.stringify(people));
  }, [people]);

  useEffect(() => {
    localStorage.setItem("split_expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addPerson = (name) => {
    const cleanName = name.trim();

    if (!cleanName) return;

    const exists = people.some(
      (person) =>
        person.toLowerCase() === cleanName.toLowerCase()
    );

    if (exists) {
      alert("This person already exists.");
      return;
    }

    setPeople((current) => [...current, cleanName]);
  };

  const addExpense = (expense) => {
    setExpenses((current) => [...current, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    );
  };

  const expenseSection = (
    <div className="left-column">
      <ExpenseForm
        people={people}
        onAddPerson={addPerson}
        onAddExpense={addExpense}
      />

      <ExpenseList
        expenses={expenses}
        onDelete={deleteExpense}
      />
    </div>
  );

  const summarySection = (
    <div className="right-column">
      <Summary
        people={people}
        expenses={expenses}
      />
    </div>
  );

  return (
    <div className="app">
      <Navbar people={people} expenses={expenses} />

      <main className="container">
        <Routes>

          <Route
            path="/"
            element={
              <>
                <section className="hero">
                  <div className="badge">
                    💸 Smart Expense Sharing
                  </div>

                  <h1>
                    Split expenses.
                    <br />
                    <span>Share memories.</span>
                  </h1>

                  <p>
                    Add your friends, split expenses,
                    and easily see who owes whom.
                  </p>
                </section>

                <section className="dashboard" id="dashboard">
                  {expenseSection}
                  {summarySection}
                </section>
              </>
            }
          />

          <Route
            path="/expenses"
            element={
              <>
                <section className="hero">
                  <h1>Manage Expenses</h1>
                  <p>Add and manage your shared expenses.</p>
                </section>
                {expenseSection}
              </>
            }
          />

          <Route
            path="/summary"
            element={
              <>
                <section className="hero">
                  <h1>Expense Summary</h1>
                  <p>Track everyone's expenses and balances.</p>
                </section>
                {summarySection}
              </>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </main>
    </div>
  );
}

export default App;
