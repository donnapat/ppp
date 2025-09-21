"use client";
import { useParams } from "next/navigation";
import { useStudentStore } from "../store/studentStore";

export default function StudentDetail() {
  const { id } = useParams();
  const student = useStudentStore((state) =>
    state.students.find((s) => s.id === id)
  );

  if (!student) return <p className="p-6">ไม่พบนักเรียน</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">รายละเอียดนักเรียน</h2>
      {student.photo && (
        <img src={student.photo} alt="student" className="w-40 h-40 object-cover rounded mb-4" />
      )}
      <p><b>ชื่อ:</b> {student.firstName} {student.lastName}</p>
      <p><b>ที่อยู่:</b> {student.address}</p>
      <p><b>เบอร์โทร:</b> {student.phone}</p>
      <p><b>โรงเรียน:</b> {student.school}</p>
      <p><b>GPA:</b> {student.gpa}</p>
      <p><b>ความสามารถพิเศษ:</b> {student.skills}</p>
      <p><b>เหตุผล:</b> {student.reason}</p>
      <p><b>สาขา:</b> {student.major}</p>
      <p><b>มหาวิทยาลัย:</b> {student.university}</p>

      <div className="mt-4">
        <h3 className="font-semibold">กิจกรรม:</h3>
        <ul className="list-disc ml-5">{student.activities.map((a, i) => <li key={i}>{a.name}</li>)}</ul>

        <h3 className="font-semibold mt-2">รางวัล:</h3>
        <ul className="list-disc ml-5">{student.awards.map((a, i) => <li key={i}>{a.name}</li>)}</ul>

        <h3 className="font-semibold mt-2">ผลงาน:</h3>
        <ul className="list-disc ml-5">{student.works.map((w, i) => <li key={i}>{w.name}</li>)}</ul>
      </div>
    </div>
  );
}
