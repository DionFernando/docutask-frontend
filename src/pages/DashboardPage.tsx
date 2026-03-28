import { useEffect, useState } from "react";
import { FileText, CheckSquare, Users, Clock3 } from "lucide-react";
import api from "../api/axios";

type User = {
  id?: number;
  fullName: string;
  email: string;
  password: string;
  role: string;
};

type DocumentItem = {
  id?: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  fileUrl: string;
  ownerId: number;
  status: string;
};

type Task = {
  id?: number;
  title: string;
  description: string;
  documentId: string;
  assignedUserId: number;
  status: string;
  priority: string;
  dueDate: string;
};

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      const [usersRes, documentsRes, tasksRes] = await Promise.all([
        api.get("/users"),
        api.get("/documents"),
        api.get("/tasks"),
      ]);

      setUsers(usersRes.data);
      setDocuments(documentsRes.data);
      setTasks(tasksRes.data);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const totalUsers = users.length;
  const totalDocuments = documents.length;
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "TODO" || task.status === "IN_PROGRESS"
  ).length;
  const activeUsers = users.filter((user) => user.role === "USER").length;
  const uploadedDocs = documents.filter((doc) => doc.status === "ACTIVE").length;
  const completedTasks = tasks.filter((task) => task.status === "DONE").length;

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: <Users size={26} />,
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
    {
      title: "Documents",
      value: totalDocuments,
      icon: <FileText size={26} />,
      bg: "bg-sky-100",
      text: "text-sky-700",
    },
    {
      title: "Tasks",
      value: totalTasks,
      icon: <CheckSquare size={26} />,
      bg: "bg-indigo-100",
      text: "text-indigo-700",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: <Clock3 size={26} />,
      bg: "bg-cyan-100",
      text: "text-cyan-700",
    },
  ];

  const recentActivities = [
    `Total users in system: ${totalUsers}`,
    `Total uploaded documents: ${totalDocuments}`,
    `Total tasks created: ${totalTasks}`,
    `Tasks pending completion: ${pendingTasks}`,
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1E3A5F]">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">
            Loading dashboard data...
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
            >
              <div className="animate-pulse space-y-3">
                <div className="h-4 w-24 rounded bg-slate-200"></div>
                <div className="h-8 w-16 rounded bg-slate-200"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1E3A5F]">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-500">
          Welcome to DocuTask Vault management dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{item.title}</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {item.value}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl ${item.bg} ${item.text}`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm xl:col-span-2">
          <h2 className="mb-4 text-lg font-semibold text-[#1E3A5F]">
            System Overview
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm text-slate-500">Active Users</p>
              <h3 className="mt-2 text-2xl font-bold text-blue-700">
                {activeUsers}
              </h3>
            </div>

            <div className="rounded-xl border border-sky-100 bg-sky-50 p-4">
              <p className="text-sm text-slate-500">Uploaded Docs</p>
              <h3 className="mt-2 text-2xl font-bold text-sky-700">
                {uploadedDocs}
              </h3>
            </div>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <p className="text-sm text-slate-500">Completed Tasks</p>
              <h3 className="mt-2 text-2xl font-bold text-indigo-700">
                {completedTasks}
              </h3>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[#1E3A5F]">
            Recent Activity
          </h2>

          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-600"
              >
                {activity}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}