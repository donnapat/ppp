"use client";
import Link from "next/link";
import { useStudentStore } from "../store/studentStore";
import { useState } from "react";

export default function StudentTable() {
  const students = useStudentStore((state) => state.students);
  const [sortKey, setSortKey] = useState<"name" | "gpa">("name");
  const [ascending, setAscending] = useState(true);

  const sortedStudents = [...students].sort((a, b) => {
    if (sortKey === "name") {
      const nameA = (a.firstName + a.lastName).toLowerCase();
      const nameB = (b.firstName + b.lastName).toLowerCase();
      return ascending ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    } else {
      return ascending ? a.gpa - b.gpa : b.gpa - a.gpa;
    }
  });

  const toggleSort = (key: "name" | "gpa") => {
    if (sortKey === key) setAscending(!ascending);
    else { setSortKey(key); setAscending(true); }
  };

  if (students.length === 0) {
    return <p className="p-6 text-center text-gray-500">ยังไม่มีข้อมูลนักเรียน</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">รายชื่อนักเรียน</h2>
      <table className="w-full border-collapse border border-gray-300 shadow-md">
        <thead className="bg-gray-100">
          <tr>
            <th
              className="border p-3 cursor-pointer hover:bg-gray-200"
              onClick={() => toggleSort("name")}
            >
              ชื่อ-นามสกุล {sortKey === "name" ? (ascending ? "↑" : "↓") : ""}
            </th>
            <th
              className="border p-3 text-center cursor-pointer hover:bg-gray-200"
              onClick={() => toggleSort("gpa")}
            >
              GPA {sortKey === "gpa" ? (ascending ? "↑" : "↓") : ""}
            </th>
            <th className="border p-3 text-center">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((s) => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="border p-2">{s.firstName} {s.lastName}</td>
              <td className="border p-2 text-center">{s.gpa}</td>
              <td className="border p-2 text-center">
                <Link href={`/student/${s.id}`} className="text-blue-500 underline hover:text-blue-700">
                  ดูเพิ่มเติม
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
