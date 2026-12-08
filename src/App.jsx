import { useEffect, useMemo, useState } from "react";
import dogImg from "/src/assets/img/dog.jpg";
import img1 from "./assets/img/image1.jpg";
import img2 from "./assets/img/image2.jpg";
import img3 from "./assets/img/image3.jpg";
import img4 from "./assets/img/image4.jpg";
import img5 from "./assets/img/image5.jpg";

const initialUsers = [
  { id: 1, name: "Atul Awari", email: "atul@example.com", role: "Admin" },
  { id: 2, name: "Rahul Sharma", email: "rahul@example.com", role: "Manager" },
  { id: 3, name: "Priya Patil", email: "priya@example.com", role: "User" },
  { id: 4, name: "Amit Desai", email: "amit@example.com", role: "User" },
  { id: 5, name: "Sneha Joshi", email: "sneha@example.com", role: "Manager" },
  { id: 6, name: "Karan Shah", email: "karan@example.com", role: "User" },
  { id: 7, name: "Neha Kulkarni", email: "neha@example.com", role: "Admin" },
];

const cardColors = {
  blue: "border-blue-500",
  green: "border-green-500",
  purple: "border-purple-500",
  orange: "border-orange-500",
};

const tabs = ["Overview", "Users", "Settings"];

function App() {
  // const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [apiUsers, setApiUsers] = useState([]);
  const [toast, setToast] = useState("");
  const [status, setStatus] = useState("draft");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
  });

  const [errors, setErrors] = useState({});

  const usersPerPage = 5;

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      `${user.name} ${user.email} ${user.role}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [users, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage),
  );

  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => {
    setToast(message);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    } else if (
      users.some(
        (user) =>
          user.email.toLowerCase() === formData.email.trim().toLowerCase(),
      )
    ) {
      newErrors.email = "This email already exists";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddUser = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.role,
    };

    setUsers((previous) => [...previous, newUser]);
    setFormData({ name: "", email: "", role: "User" });
    setErrors({});
    setShowModal(false);
    setCurrentPage(1);
    showToast("User added successfully!");
  };

  const handleDeleteUser = (id) => {
    setUsers((previous) => previous.filter((user) => user.id !== id));
    setCurrentPage(1);
    showToast("User deleted successfully!");
  };

  const fetchApiUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!response.ok) {
        throw new Error("Unable to fetch users");
      }

      const data = await response.json();
      setApiUsers(data);
      showToast("API users loaded successfully!");
    } catch (error) {
      showToast(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const dashboardCards = [
    { title: "Total Users", value: users.length, color: "blue", icon: "👥" },
    {
      title: "Active Users",
      value: users.length - 1,
      color: "green",
      icon: "✅",
    },
    {
      title: "Managers",
      value: users.filter((u) => u.role === "Manager").length,
      color: "purple",
      icon: "👔",
    },
    {
      title: "Admins",
      value: users.filter((u) => u.role === "Admin").length,
      color: "orange",
      icon: "🛡️",
    },
  ];

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);

    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "dark bg-gray-950 text-gray-100"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Toggle sidebar"
          >
            ☰
          </button>

          <h1 className="text-xl font-bold text-blue-600">React Admin</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm
            hover:bg-gray-100 dark:border-gray-600 dark:text-gray-100
            dark:hover:bg-gray-800"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                A
              </span>
              <span className="hidden text-sm font-medium sm:inline">
                Admin ▾
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-lg border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    showToast("Profile clicked");
                  }}
                  className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    showToast("Settings clicked");
                  }}
                  className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  Settings
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    showToast("Logout demo clicked");
                  }}
                  className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-gray-700"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <button
            className="fixed inset-0 z-10 bg-black/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed bottom-0 left-0 top-16 z-20 w-64 border-r border-gray-200 bg-white p-4 transition-transform dark:border-gray-700 dark:bg-gray-900 md:sticky md:top-16 md:block md:h-[calc(100vh-4rem)] md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <nav className="space-y-2">
            {["Dashboard", "Users", "Reports", "Settings"].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveTab(item === "Dashboard" ? "Overview" : item);
                  setSidebarOpen(false);
                }}
                className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-gray-800 ${
                  activeTab === (item === "Dashboard" ? "Overview" : item)
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                    : ""
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Dashboard Overview</h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Welcome back! Here is your dashboard summary.
              </p>
              <h1 class="font-poppins">This headline will use Poppins.</h1>
              <p class="font-script">
                This will use the Great Vibes font family.
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Add User
            </button>
          </div>

          {/* Dashboard Cards */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardCards.map((card) => (
              <div
                key={card.title}
                className={`rounded-xl border-l-4 ${cardColors[card.color]} bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-gray-900`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {card.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold">{card.value}</p>
                  </div>
                  <span className="text-3xl">{card.icon}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Tabs */}
          <section className="mb-6 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900">
            <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 px-4 py-3 text-sm font-medium ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-blue-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="py-4 text-sm">
              {activeTab === "Overview" && (
                <p>Here is your dashboard overview and summary.</p>
              )}

              {activeTab === "Users" && (
                <p>You currently have {users.length} users in your system.</p>
              )}

              {activeTab === "Settings" && (
                <p>Manage your application preferences here.</p>
              )}

              {activeTab === "Reports" && <p>Reports section selected.</p>}
            </div>
          </section>

          {/* Users Table */}
          <section className="mb-8 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-900 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">User Management</h3>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search users..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800 sm:w-64"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                    >
                      <td className="p-3 font-medium">{user.name}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {user.role}
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="rounded-md px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {currentUsers.length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-6 text-center text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Showing {currentUsers.length} of {filteredUsers.length} users
              </p>

              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600"
                >
                  Previous
                </button>

                <span className="px-3 py-2 text-sm">
                  {currentPage} / {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600"
                >
                  Next
                </button>
              </div>
            </div>
          </section>

          {/* color use */}
          <div class="mx-auto flex max-w-md items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 dark:bg-gray-800">
            <span class="inline-flex shrink-0 rounded-full border border-pink-300 bg-pink-100 p-2 dark:border-pink-300/10 dark:bg-pink-400/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                class="size-6 stroke-pink-700 dark:stroke-pink-500"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                ></path>
              </svg>
            </span>
            <div>
              <p class="text-gray-700 dark:text-gray-400">
                <span class="font-medium text-gray-950 dark:text-white">
                  Tom Watson
                </span>{" "}
                mentioned you in{" "}
                <span class="font-medium text-gray-950 dark:text-white">
                  Logo redesign
                </span>
              </p>
              <p class="mt-1 text-gray-500">9:37am</p>
            </div>
          </div>

          {/* Add User Form */}
          <section className="mt-8 mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Add User Form</h3>

            <form
              onSubmit={handleAddUser}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
              noValidate
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter name"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="mb-1 block text-sm font-medium"
                >
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-800"
                >
                  <option>User</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="rounded-lg bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Save User
                </button>
              </div>
            </form>
          </section>

          {/* Draft / Published */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Publish Status</h3>

            <fieldset className="rounded-lg border border-gray-300 p-4 dark:border-gray-600">
              <legend className="px-2 text-sm font-medium">
                Select status
              </legend>

              <div className="flex flex-wrap gap-6">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={status === "draft"}
                    onChange={(event) => setStatus(event.target.value)}
                    className="peer"
                  />
                  <span className="text-sm peer-checked:font-bold peer-checked:text-blue-600">
                    Draft
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="published"
                    checked={status === "published"}
                    onChange={(event) => setStatus(event.target.value)}
                    className="peer"
                  />
                  <span className="text-sm peer-checked:font-bold peer-checked:text-green-600">
                    Published
                  </span>
                </label>
              </div>
            </fieldset>

            <p className="mt-3 text-sm">
              Current status:{" "}
              <span
                className={`font-bold ${
                  status === "published" ? "text-green-600" : "text-blue-600"
                }`}
              >
                {status.toUpperCase()}
              </span>
            </p>
          </section>
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <label className="relative block">
              <span className="sr-only">Search</span>
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                <svg
                  className="h-5 w-5 fill-gray-300"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for anything..."
                type="text"
                name="search"
                className="block w-full rounded-md border border-gray-300 bg-white py-2 pr-3 pl-9 text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-sky-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              />
            </label>
          </section>
          {/* Group Hover */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Group Hover Example</h3>

            <div className="group flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-blue-400 hover:bg-blue-50 dark:border-gray-700 dark:hover:bg-gray-800">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl group-hover:bg-blue-600 group-hover:text-white">
                👤
              </div>

              <div>
                <h4 className="font-semibold group-hover:text-blue-600">
                  User Profile
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Hover over this card to see group-hover.
                </p>
              </div>
            </div>
          </section>

          {/* Peer Validation */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Peer Validation</h3>

            <label
              htmlFor="peerEmail"
              className="mb-1 block text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="peerEmail"
              type="email"
              placeholder="Enter a valid email"
              className="peer w-full rounded-lg border border-gray-300 px-4 py-2 outline-none invalid:border-red-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800"
            />

            <p className="mt-1 hidden text-xs text-red-600 peer-invalid:block">
              Please enter a valid email address.
            </p>
          </section>

          {/* Accordion */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <h3 className="mb-4 text-lg font-bold">Accordion</h3>

            {[
              {
                question: "What is React?",
                answer:
                  "React is a JavaScript library for building user interfaces.",
              },
              {
                question: "What is Tailwind CSS?",
                answer: "Tailwind CSS is a utility-first CSS framework.",
              },
              {
                question: "What is useState?",
                answer:
                  "useState is a React Hook used to manage component state.",
              },
            ].map((item, index) => (
              <div
                key={item.question}
                className="border-b border-gray-200 dark:border-gray-700"
              >
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between py-4 text-left font-medium"
                >
                  {item.question}
                  <span>{activeAccordion === index ? "−" : "+"}</span>
                </button>

                {activeAccordion === index && (
                  <p className="pb-4 text-sm text-gray-500 dark:text-gray-400">
                    {item.answer}
                  </p>
                )}
              </div>
            ))}
          </section>

          {/* API Integration */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">API Integration</h3>

              <button
                onClick={fetchApiUsers}
                disabled={loading}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Loading..." : "Fetch API Users"}
              </button>
            </div>

            {loading && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                Loading users...
              </div>
            )}

            {apiUsers.length > 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {apiUsers.slice(0, 6).map((user) => (
                  <div
                    key={user.id}
                    className="rounded-lg border border-gray-200 p-3 dark:border-gray-700"
                  >
                    <p className="font-semibold">{user.name}</p>
                    <p className="break-all text-sm text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
          {/* Image Class */}
          <div>
            {/* <!-- Width of 16 by default, 32 on medium screens, and 48 on large screens --> */}

            <img
              className="w-16 md:w-32 lg:w-48 mx-auto block   object-cover sm:mx-0 sm:shrink-0"
              src="/src/assets/img/dog.jpg"
              alt="Dog"
            />
          </div>

          {/* <div class="grid xs:grid-cols-2 3xl:grid-cols-6">
            <img
              class="h-48 w-full object-cover md:h-full md:w-48"
              src="/src/assets/img/dog.jpg"
              alt="Dog"
            />
          </div> */}
          {/* Responsive Image */}
          <div className="mx-auto mb-8 max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl">
            <div className="md:flex">
              <div className="md:shrink-0">
                <img
                  className="h-48 w-full object-cover md:h-full md:w-48"
                  src="/src/assets/img/dog.jpg"
                  alt="Dog"
                />
              </div>
              <div className="p-8">
                <div className="text-sm font-semibold tracking-wide text-indigo-500 uppercase">
                  Company retreats
                </div>
                <a
                  href="#"
                  className="mt-1 block text-lg leading-tight font-medium text-black hover:underline"
                >
                  Incredible accommodation for your team
                </a>
                <p className="mt-2 text-gray-500">
                  Looking to take your team away on a retreat to enjoy awesome
                  food and take in some sunshine? We have a list of places to do
                  just that.
                </p>
              </div>
            </div>
          </div>
          {/* image aspect ratio */}
          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div>
              {/* <img
              className="mx-auto aspect-3/2 h-auto w-full max-w-sm rounded-lg object-cover"
              src={dogImg}
              alt="Dog"
            /> */}

              <img
                className=" mx-auto aspect-3/2 h-auto w-full max-w-sm rounded-lg object-cover"
                src="/src/assets/img/dog.jpg"
                alt="Dog"
              />
              {/* <img
                className=" mx-auto aspect-square w-full max-w-sm rounded-lg object-cover"
                src="/src/assets/img/dog.jpg"
                alt="Dog"
              /> */}
            </div>
          </section>

          <section className="mb-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <iframe
              className="mx-auto aspect-video w-full max-w-xl rounded-lg"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </section>
          {/* image columns */}
          <h1>With Image Columns</h1>
          <div className="columns-1 gap-4 space-y-4 sm:columns-2 sm:gap-6 sm:space-y-6 md:columns-3 lg:gap-8 lg:space-y-8">
            <img
              className="aspect-3/2 w-full break-inside-avoid rounded-lg object-cover"
              src={img1}
              alt="Image 1"
            />
            <img
              className="aspect-square w-full break-inside-avoid rounded-lg object-cover"
              src={img2}
              alt="Image 2"
            />
            <img
              className="aspect-square w-full break-inside-avoid rounded-lg object-cover"
              src={img3}
              alt="Image 3"
            />
            <img
              className="aspect-3/2 w-full break-inside-avoid rounded-lg object-cover"
              src={img4}
              alt="Image 4"
            />
            <img
              className="aspect-3/2 w-full break-inside-avoid rounded-lg object-cover"
              src={img5}
              alt="Image 5"
            />
            <img
              className="aspect-square w-full break-inside-avoid rounded-lg object-cover"
              src={img2}
              alt="Image 6"
            />
          </div>
          {/* with grid */}
          <h1>With Image Grid</h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img5}
              alt="Image 1"
            />
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img4}
              alt="Image 2"
            />
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img2}
              alt="Image 3"
            />
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img3}
              alt="Image 4"
            />
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img1}
              alt="Image 5"
            />
            <img
              className="aspect-square w-full rounded-lg object-cover"
              src={img5}
              alt="Image 6"
            />
          </div>
          {/* break after column */}
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="columns-2">
              <p>Well, let me tell you something, ...</p>
              <p class="break-after-column md:break-after-auto">
                Sure, go ahead, laugh...
              </p>
              <p>Maybe we can live without...</p>
              <p>Look. If you think this is...</p>
            </div>
          </section>

          {/* break-inside-column */}
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="columns-2">
              <p>Let me tell you something, ...</p>
              <p class="break-inside-avoid-column md:break-inside-auto">
                Sure, go ahead, laugh...
              </p>
              <p>Maybe we can live without...</p>
              <p>Look. If you think this is...</p>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <p className="flex justify-center mb-0">Z-index</p>
            <div className="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
              <div className="flex justify-center -space-x-3 font-mono text-sm leading-6 font-bold text-white">
                <div class="z-40 md:z-40 flex size-16 items-center justify-center rounded-full bg-pink-500 shadow-lg outline-2 outline-white dark:outline-[#11121E]">
                  05
                </div>
                <div class="z-30 md:z-30 flex size-16 items-center justify-center rounded-full bg-pink-500 shadow-lg outline-2 outline-white dark:outline-[#11121E]">
                  04
                </div>
                <div class="z-20 md:z-20 flex size-16 items-center justify-center rounded-full bg-pink-500 shadow-lg outline-2 outline-white dark:outline-[#11121E]">
                  03
                </div>
                <div class="z-10 md:z-10 flex size-16 items-center justify-center rounded-full bg-pink-500 shadow-lg outline-2 outline-white dark:outline-[#11121E]">
                  02
                </div>
                <div class="z-0 md:z-0 flex size-16 items-center justify-center rounded-full bg-pink-500 shadow-lg outline-2 outline-white dark:outline-[#11121E]">
                  01
                </div>
              </div>
            </div>
          </section>
          <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
            <div class="grid grid-cols-6 gap-4 text-center font-mono text-sm leading-6 font-bold text-white">
              <div class="rounded-lg p-4 border text-black/10 dark:text-white/12.5 bg-size-[8px_8px] bg-top-left bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)]"></div>
              <div class="col-span-4 col-start-2 rounded-lg bg-sky-500 p-4">
                01
              </div>
              <div class="rounded-lg p-4 border text-black/10 dark:text-white/12.5 bg-size-[8px_8px] bg-top-left bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)]"></div>
              <div class="col-start-1 col-end-3 rounded-lg bg-sky-500 p-4">
                02
              </div>
              <div class="rounded-lg p-4 border text-black/10 dark:text-white/12.5 bg-size-[8px_8px] bg-top-left bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)]"></div>
              <div class="rounded-lg p-4 border text-black/10 dark:text-white/12.5 bg-size-[8px_8px] bg-top-left bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)]"></div>
              <div class="col-span-2 col-end-7 rounded-lg bg-sky-500 p-4">
                03
              </div>
              <div class="col-start-1 col-end-7 rounded-lg bg-sky-500 p-4">
                04
              </div>
            </div>
          </div>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="flex md-flex-row gap-x-4 font-mono text-sm leading-6 font-bold text-white">
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                01
              </div>
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                02
              </div>
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                03
              </div>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="flex flex-row-reverse gap-x-4 font-mono text-sm leading-6 font-bold text-white">
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                01
              </div>
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                02
              </div>
              <div class="flex h-14 w-14 items-center justify-center rounded-lg bg-fuchsia-500">
                03
              </div>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
              <div class="grid grid-cols-1">
                <div class="col-start-1 row-start-1 rounded-lg border text-black/10 dark:text-white/12.5 bg-size-[8px_8px] bg-top-left bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)]"></div>
                <div class="col-start-1 row-start-1 flex flex-nowrap gap-4 rounded-lg font-mono text-sm/6 font-bold text-white">
                  <div class="w-2/5 flex-none last:pr-8">
                    <div class="flex w-full items-center justify-center rounded-lg bg-sky-500 p-4">
                      01
                    </div>
                  </div>
                  <div class="w-2/5 flex-none last:pr-8">
                    <div class="flex w-full items-center justify-center rounded-lg bg-sky-500 p-4">
                      02
                    </div>
                  </div>
                  <div class="w-2/5 flex-none last:pr-8">
                    <div class="flex w-full items-center justify-center rounded-lg bg-sky-500 p-4">
                      03
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div class="grid grid-cols-[auto_1fr_auto] gap-x-4 px-4 py-6">
              <div>
                <img
                  className="size-28 rounded-full"
                  src="src/assets/img/men.jpg"
                />
                <div class="font-semibold text-gray-900 sm:col-start-2 dark:text-white">
                  Spencer Sharp
                </div>
                <p class="self-baseline-last text-sm sm:col-start-2">
                  Working on the future of astronaut recruitment at Space
                  Recruit.
                </p>
              </div>
              <a
                href="#"
                class="self-baseline-last font-mono text-xs font-medium text-gray-400 underline hover:text-blue-500 dark:text-gray-500"
              >
                spacerecruit.com
              </a>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            {/* superscript */}
            <div className="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
              <p class="text-center font-source text-lg text-gray-900 ordinal dark:text-gray-200">
                1st
              </p>
              <p class="text-center font-ubuntu-mono text-lg text-gray-900 stacked-fractions dark:text-gray-200">
                1/2 3/4 5/6
              </p>
              <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
                <dl class="mx-auto grid max-w-2xs grid-cols-2 text-gray-900 dark:text-gray-200">
                  <dt class="border-b border-gray-200 py-2 dark:border-white/10">
                    Subtotal
                  </dt>
                  <dd class="border-b border-gray-200 py-2 text-right slashed-zero tabular-nums dark:border-white/10">
                    $100.00
                  </dd>
                  <dt class="border-b border-gray-200 py-2 dark:border-white/10">
                    Tax
                  </dt>
                  <dd class="border-b border-gray-200 py-2 text-right slashed-zero tabular-nums dark:border-white/10">
                    $14.50
                  </dd>
                  <dt class="py-2 font-medium">Total</dt>
                  <dd class="py-2 text-right font-medium slashed-zero tabular-nums">
                    $114.50
                  </dd>
                </dl>
              </div>
            </div>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <article>
              <time>Mar 10, 2020</time>
              <h2>Boost your conversion rate</h2>
              <p class="line-clamp-3">
                Nulla dolor velit adipisicing duis excepteur esse in duis
                nostrud occaecat mollit incididunt deserunt sunt. Ut ut sunt
                laborum ex occaecat eu tempor labore enim adipisicing minim ad.
                Est in quis eu dolore occaecat excepteur fugiat dolore nisi
                aliqua fugiat enim ut cillum. Labore enim duis nostrud eu. Est
                ut eiusmod consequat irure quis deserunt ex. Enim laboris dolor
                magna pariatur. Dolor et ad sint voluptate sunt elit mollit
                officia ad enim sit consectetur enim.
              </p>
              <div className="mt-4 flex gap-x-2.5 text-sm leading-6 font-semibold text-gray-900 dark:text-gray-200">
                <img
                  className="h-6 w-6 flex-none rounded-full bg-gray-50 dark:bg-gray-900"
                  src="src/assets/img/men.jpg"
                />
                Lindsay Walton
              </div>
            </article>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div className="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
              <div className="flex flex-col gap-8">
                <ul class="list-disc md:list-disc">
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                </ul>

                <ol class="list-decimal md:list-decimal">
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                </ol>

                <ul class="list-none md:list-none">
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                  <li>
                    Now this is a story all about how, my life got
                    flipped-turned upside down
                  </li>
                </ul>
              </div>
            </div>
            <p class="overline">
              Now this is a story all about how, my life got flipped-turned
              upside down
            </p>
            <p class="capitalize md:uppercase">Lorem ipsum dolor sit amet</p>
            <p class="indent-8">
              So I started to walk into the water.Now this is a story all about
              how, my life got flipped-turned upside down
            </p>
            <p class="whitespace-normal">
              Hey everyone! It's almost 2022 and we still don't know if there
              are aliens living among us, or do we? Maybe the person writing
              this is an alien. You will never know.
            </p>
          </section>
          <section className="mb-8 mt-8 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-900">
            <div className="bg-[url(/src/assets/img/image4.jpg)] h-64 overflow-y-scroll bg-center md:bg-top ">
              <div className="min-h-full bg-black/40 p-8 sm:px-16 sm:py-12">
                <p className="text-center font-serif text-xl leading-6 text-white italic sm:text-2xl sm:leading-8">
                  Because the mail never stops. It just keeps coming and coming
                  and coming, there's never a let-up. It's relentless. Every day
                  it piles up more and more and more. And you gotta get it out
                  but the more you get it out the more it keeps coming in. And
                  then the barcode reader breaks and it's Publisher's Clearing
                  House day.
                </p>
                <div class="font-inter mt-6 text-center text-sm font-bold text-white sm:text-base">
                  — Newman
                </div>
              </div>
            </div>
          </section>

          <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
            <div class="flex flex-col items-center justify-around gap-4 text-center text-sm leading-6 font-bold text-white sm:flex-row">
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  rounded-t-lg
                </p>
                <div class="size-16 rounded-t-lg bg-blue-500 p-4"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  rounded-r-lg
                </p>
                <div class="size-16 rounded-r-lg bg-blue-500 p-4"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  rounded-b-lg
                </p>
                <div class="size-16 rounded-b-lg bg-blue-500 p-4"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  rounded-l-lg
                </p>
                <div class="size-16 rounded-l-lg bg-blue-500 p-4"></div>
              </div>
            </div>
          </div>

          <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
            <div class="flex flex-col items-center justify-around gap-4 text-center text-sm leading-6 font-bold text-white sm:flex-row">
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-t-4
                </p>
                <div class="size-16 border-t-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-r-4
                </p>
                <div class="size-16 border-r-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-b-4
                </p>
                <div class="size-16 border-b-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-l-4
                </p>
                <div class="size-16 border-l-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
            </div>
          </div>

          <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
            <div class="flex flex-col items-center justify-around gap-4 text-center text-sm leading-6 font-bold text-white sm:flex-row">
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-x-4
                </p>
                <div class="size-16 border-x-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
              <div class="flex shrink-0 flex-col items-center">
                <p class="mb-3 text-center font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
                  border-y-4
                </p>
                <div class="size-16 border-y-4 border-indigo-500 p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20"></div>
              </div>
            </div>
          </div>

          <div class="not-prose overflow-auto rounded-lg bg-white outline outline-white/5 dark:bg-gray-950/50 p-8">
            <div class="mx-auto grid max-w-lg grid-cols-3 divide-x-4 divide-indigo-500 rounded-lg text-center font-mono text-sm leading-6 font-bold text-gray-400">
              <div class="p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20">
                01
              </div>
              <div class="p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20">
                02
              </div>
              <div class="p-4 outline-1 -outline-offset-1 outline-gray-900/20 outline-dashed dark:outline-white/20">
                03
              </div>
            </div>
          </div>

          {/* light dark mode */}
          {/* <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-10 transition-colors duration-300"> */}
          {/* Theme Toggle */}
          {/* <div className="mb-8 text-center">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
              >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>
            </div> */}

          {/* Card */}
          {/* <div className="max-w-sm mx-auto bg-white dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5 transition-colors duration-300">
              <div>
                <span className="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
                  <svg
                    className="h-6 w-6 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </span>
              </div>

              <h3 className="text-gray-900 dark:text-white mt-5 text-base font-medium tracking-tight">
                Writes upside-down
              </h3>

              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                The Zero Gravity Pen can be used to write in any orientation,
                including upside-down. It even works in outer space.
              </p>
            </div>
          </div> */}
          {/* Footer */}
          <footer className="py-5 text-center text-sm text-gray-500 dark:text-gray-400">
            React Admin Dashboard • Tailwind CSS Practice
          </footer>
        </main>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-900"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 id="modal-title" className="text-xl font-bold">
                Add New User
              </h3>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg px-3 py-1 text-xl hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddUser} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="modalName"
                  className="mb-1 block text-sm font-medium"
                >
                  Name
                </label>
                <input
                  id="modalName"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-800"
                  placeholder="Enter name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modalEmail"
                  className="mb-1 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="modalEmail"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-800"
                  placeholder="Enter email"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modalRole"
                  className="mb-1 block text-sm font-medium"
                >
                  Role
                </label>
                <select
                  id="modalRole"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-800"
                >
                  <option>User</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setErrors({});
                  }}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
