"use client";
import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useStudentStore } from "../store/studentStore";
import { v4 as uuidv4 } from "uuid";
import Link from "next/link";

interface FormValues {
  firstName: string;
  lastName: string;
  address?: string;
  phone: string;
  school?: string;
  gpa: number;
  skills?: string;
  reason?: string;
  major?: string;
  university?: string;
  photo?: string;
  activities: { name: string }[];
  awards: { name: string }[];
  works: { name: string }[];
}

export default function FormStudent() {
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<FormValues>({
    defaultValues: {
      activities: [{ name: "" }],
      awards: [{ name: "" }],
      works: [{ name: "" }],
    },
  });

  const addStudent = useStudentStore((state) => state.addStudent);
  const [preview, setPreview] = useState("");

  const { fields: activityFields, append: appendActivity, remove: removeActivity } = useFieldArray({ control, name: "activities" });
  const { fields: awardFields, append: appendAward, remove: removeAward } = useFieldArray({ control, name: "awards" });
  const { fields: workFields, append: appendWork, remove: removeWork } = useFieldArray({ control, name: "works" });

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: FormValues) => {
    const student = { id: uuidv4(), ...data, photo: preview };
    addStudent(student);
    alert("เพิ่มข้อมูลสำเร็จ");
    reset();
    setPreview("");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto p-8 bg-white border border-gray-200 rounded-xl shadow-sm space-y-6"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">เพิ่ม Portfolio</h2>
        <Link
          href="/student-list"
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-200 transition"
        >
          รายชื่อนักเรียน
        </Link>
      </div>

      <div className="space-y-4">
        <input
          placeholder="ชื่อ"
          {...register("firstName", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        {errors.firstName && <span className="text-red-500 text-sm">กรุณากรอกชื่อ</span>}

        <input
          placeholder="นามสกุล"
          {...register("lastName", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        {errors.lastName && <span className="text-red-500 text-sm">กรุณากรอกนามสกุล</span>}

        <input
          placeholder="ที่อยู่"
          {...register("address")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="เบอร์โทร"
          {...register("phone", { required: true })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="โรงเรียน"
          {...register("school")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="GPA"
          type="number"
          step="0.01"
          {...register("gpa", { required: true, min: 0, max: 4 })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="ความสามารถพิเศษ"
          {...register("skills")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <textarea
          placeholder="เหตุผลในการสมัครเข้าเรียน"
          {...register("reason")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="สาขาที่เลือก"
          {...register("major")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />

        <input
          placeholder="มหาวิทยาลัย"
          {...register("university")}
          className="w-full px-4 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-1">อัปโหลดรูปภาพ:</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="block w-full text-sm text-gray-600"
        />
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-3 w-32 h-32 object-cover rounded border border-gray-300"
          />
        )}
      </div>

      {/* กิจกรรม */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">กิจกรรม:</label>
        {activityFields.map((field, index) => (
          <div key={field.id} className="flex gap-2 mb-2">
            <input
              {...register(`activities.${index}.name` as const)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
            />
            <button
              type="button"
              onClick={() => removeActivity(index)}
              className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
            >
              ลบ
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendActivity({ name: "" })}
          className="mt-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded hover:bg-gray-200 transition"
        >
          เพิ่มกิจกรรม
        </button>
      </div>

      {/* รางวัล */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">รางวัล:</label>
        {awardFields.map((field, index) => (
          <div key={field.id} className="flex gap-2 mb-2">
            <input
              {...register(`awards.${index}.name` as const)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
            />
            <button
              type="button"
              onClick={() => removeAward(index)}
              className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
            >
              ลบ
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendAward({ name: "" })}
          className="mt-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded hover:bg-gray-200 transition"
        >
          เพิ่มรางวัล
        </button>
      </div>

      {/* ผลงาน */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">ผลงาน:</label>
        {workFields.map((field, index) => (
          <div key={field.id} className="flex gap-2 mb-2">
            <input
              {...register(`works.${index}.name` as const)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
            />
            <button
              type="button"
              onClick={() => removeWork(index)}
              className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
            >
              ลบ
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendWork({ name: "" })}
          className="mt-2 px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded hover:bg-gray-200 transition"
        >
          เพิ่มผลงาน
        </button>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition"
      >
        บันทึก
      </button>
    </form>
  );
}
