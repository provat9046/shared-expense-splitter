
import { Wallet, Share2 } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ people, expenses }) {
  const handleShare = async () => {
    const total = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    let message = "💸 Split & Share\n\n";
    message += `Total Expenses: ₹${total.toFixed(2)}\n`;
    message += `Total Members: ${people.length}\n\n`;
    message += "Individual Balances:\n";

    people.forEach((person) => {
      let paid = 0;
      let share = 0;

      expenses.forEach((expense) => {
        if (expense.paidBy === person) {
          paid += expense.amount;
        }

        const personSplit = expense.split.find(
          (item) => item.person === person
        );

        if (personSplit) {
          share += personSplit.amount;
        }
      });

      const balance = paid - share;

      if (balance > 0.005) {
        message += `${person} receives ₹${balance.toFixed(2)}\n`;
      } else if (balance < -0.005) {
        message += `${person} owes ₹${Math.abs(balance).toFixed(2)}\n`;
      } else {
        message += `${person}: Settled\n`;
      }
    });

    try {
      await navigator.clipboard.writeText(message);
      alert("Expense summary copied successfully!");
    } catch {
      alert("Unable to copy the expense summary.");
    }
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="logo"
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <div className="logo-icon">
          <Wallet size={21} />
        </div>
        <span>Split & Share</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Dashboard</NavLink>

        <NavLink to="/expenses">Expenses</NavLink>

        <NavLink to="/summary">Summary</NavLink>

        <button
          className="share-btn"
          onClick={handleShare}
        >
          <Share2 size={17} />
          Share
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
