import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaBook,
  FaCalendarAlt,
  FaClipboardList,
  FaSearch,
  FaSignOutAlt,
  FaUserGraduate,
} from "react-icons/fa";
import { GiBookCover } from "react-icons/gi";
import ThemeToggle from "../components/ThemeToggle";
import { getMyIssuedBooks } from "../api/api.js";
import { clearAuth, getToken, getUser } from "../utils/auth";

const navItems = [
  { label: "Search Books", icon: FaSearch },
  { label: "My Issued Books", icon: FaBook },
  { label: "Due Dates & Fines", icon: FaBell },
];

const cards = [
  {
    title: "Search Book",
    icon: FaSearch,
    description: "Search by title, author, department, or semester.",
    content: "Book search API placeholder",
  },
  {
    title: "My Issued Books",
    icon: FaBook,
    description: "See issued books, return status, and due dates.",
    content: "Issued books placeholder",
  },
  {
    title: "Due Date & Fine Notifications",
    icon: FaCalendarAlt,
    description: "Receive reminders before fines begin.",
    content: "No fine notifications",
  },
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: "Student", email: "" });
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [loadingBooks, setLoadingBooks] = useState(true);

  useEffect(() => {
    const storedUser = getUser();

    if (storedUser?.name) {
      setProfile(storedUser);
    } else {
      const token = getToken();

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));

          setProfile({
            name: payload.name || "Student",
            email: payload.email || "",
          });
        } catch {
          setProfile({
            name: "Student",
            email: "",
          });
        }
      }
    }

    loadIssuedBooks();
  }, []);

  const loadIssuedBooks = async () => {
    try {
      const data = await getMyIssuedBooks();
      setIssuedBooks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingBooks(false);
    }
  };

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#06171c] dark:text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-slate-200 bg-white/85 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 lg:block">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-200">
              <GiBookCover className="h-7 w-7" />
            </span>
            <div>
              <p className="font-semibold text-slate-950 dark:text-white">
                DatmLib LMS
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Student Portal
              </p>
            </div>
          </div>

          <nav className="mt-10 space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${index === 0 ? "bg-sky-100 text-sky-700 dark:bg-sky-300/15 dark:text-sky-100" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"}`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-200 dark:hover:bg-red-500/20"
          >
            <FaSignOutAlt className="h-4 w-4" />
            Logout
          </button>
        </aside>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/80">
              <p className="text-sm font-semibold text-emerald-600">
                Student Portal
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Welcome back
              </h2>

              <p className="mt-3 text-slate-500">
                View issued books, due dates and fines.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-500/20 dark:bg-emerald-500/10">
              <p className="text-xs uppercase tracking-widest text-emerald-700">
                Profile
              </p>

              <h3 className="mt-3 text-2xl font-bold">{profile.name}</h3>

              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {profile.email}
              </p>
            </div>
          </section>

          <section className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Issued Books</p>

              <h3 className="mt-3 text-4xl font-bold">{issuedBooks.length}</h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Active Loans</p>

              <h3 className="mt-3 text-4xl font-bold">
                {issuedBooks.filter((b) => b.status === "ISSUED").length}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Total Fine</p>

              <h3 className="mt-3 text-4xl font-bold text-red-600">
                ₹
                {issuedBooks.reduce(
                  (sum, book) => sum + Number(book.fineAmount || 0),
                  0,
                )}
              </h3>
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Issued Books</h2>

              <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
                {issuedBooks.length} Books
              </span>
            </div>

            {loadingBooks ? (
              <div className="mt-6 rounded-2xl border bg-white p-8 text-center">
                Loading books...
              </div>
            ) : issuedBooks.length === 0 ? (
              <div className="mt-6 rounded-2xl border bg-white p-8 text-center">
                No books issued yet.
              </div>
            ) : (
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {issuedBooks.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="text-lg font-bold">{book.bookTitle}</h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          book.status === "ISSUED"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {book.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-slate-500">{book.author}</p>

                    <div className="mt-5 space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Roll Number:</span>{" "}
                        {book.rollNumber}
                      </div>

                      <div>
                        <span className="font-medium">Issued:</span>{" "}
                        {new Date(book.issuedAt).toLocaleDateString()}
                      </div>

                      <div>
                        <span className="font-medium">Due:</span>{" "}
                        {new Date(book.dueAt).toLocaleDateString()}
                      </div>

                      <div>
                        <span className="font-medium">Fine:</span>{" "}
                        <span className="font-bold text-red-600">
                          ₹{book.fineAmount}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
