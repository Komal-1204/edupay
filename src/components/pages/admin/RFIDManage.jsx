import { useState, useEffect } from "react";
import {
  Wifi,
  Search
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";

export default function RFIDManage() {
  const [students, setStudents] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, []);

  const handleToggleStatus = (studentId) => {
    const updatedStudents = students.map((s) =>
      s.id === studentId
        ? {
            ...s,
            rfidStatus:
              s.rfidStatus === "active" ? "inactive" : "active"
          }
        : s
    );

    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents));
  };

  // 🔎 Search by Name OR Roll No
  const filteredStudents = students.filter((s) => {
    const search = searchInput.toLowerCase();

    return (
      s.name?.toLowerCase().includes(search) ||
      s.roll?.toString().includes(search)
    );
  });

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      <Sidebar activePage="rfid" />

      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex justify-between mb-10">
            <h1 className="text-3xl font-black flex items-center gap-3">
              <Wifi className="text-blue-600 rotate-90" />
              RFID Card Control
            </h1>

            {/* Search */}
            <div className="flex w-96">
              <input
                type="text"
                placeholder="Search by Name or Roll No..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="flex-1 px-4 py-3 border rounded-l-xl outline-none"
              />

              <button
                className="px-5 bg-blue-600 text-white rounded-r-xl flex items-center justify-center"
              >
                <Search size={18} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-100 text-gray-600 text-sm uppercase tracking-wider">
                <tr>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Roll No</th>
                  <th className="p-4 text-left">Class</th>
                  <th className="p-4 text-left">RFID</th>
                  <th className="p-4 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-t hover:bg-gray-50 transition">
                    <td className="p-4 font-semibold text-slate-800">
                      {student.name}
                    </td>

                    <td className="p-4 text-slate-600">
                      {student.roll}
                    </td>

                    <td className="p-4 text-slate-600">
                      {student.class}
                    </td>

                    <td className="p-4 font-mono text-blue-600">
                      {student.rfid || "Not Assigned"}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(student.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          student.rfidStatus === "active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {student.rfidStatus || "inactive"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}