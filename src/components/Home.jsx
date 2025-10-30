import {useState, useEffect} from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { fetchStudents, createStudent, deleteStudent, updateStudent } from "./lib/api";


export default function Home() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState (false);
    const [error, setError] = useState ("");

    useEffect(() => {
        (async () => {
            try {
                setLoading (true);
                const data = await fetchStudents();
                setStudents (data);
            } catch (err) {
                setError ("Failed to fetch students");
            } finally {
                setLoading (false);
            }
        })();
    }, []);

    async function handleAdd(student) {
        const created = await createStudent(student);
        setStudents(prev => [...prev, created]);
    }
    async function handleEdit(st) { 
        const updated = await updateStudent (st._id, st); 
        setStudents (prev => prev.map (s => s._id === updated._id ? updated : s));
    }
    async function handleDelete(id) {
        await deleteStudent (id);
        setStudents (prev => prev.filter (s => s._id !== id));
    }

    return (
      <main className="max-w-2xl mx-auto p-4">
          <StudentForm onSubmit={handleAdd} />
          {loading && <p>Loading students...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {students.map(s=> 
            <StudentCard key={s._id} student={s} onDelete={handleDelete} onEdit={handleEdit} />
            )}
        </main>
    );      


}