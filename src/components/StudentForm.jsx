import { useState } from "react";

export default function StudentForm({ onSubmit }) {
    const [form, setForm] = useState({name: "", email: "", age: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };
// f= {name:"", email:"", age:""} -> {...f, [name]: value} -> updates specific field in form state
// ...f = spreads existing form state
// [name]: value = updates the specific field based on input name attribute
// e.g., if input name="email", it updates form.email

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!form.name || !form.email || !form.age) {
            alert("Please fill in all fields");
            return;
        }

        onSubmit({...form, age: Number(form.age) });
        setForm({name: "", email: "", age: "" });
        // Reset form after submission

        // Here you can add logic to send form data to a server or update state in a parent component
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-xl border bg-white space-x-2 flex mb-4">
            <input
                name="name" 
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="border rounded-lg px-2 flex-1"
            />

            <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="border rounded-lg px-2 flex-1"
            />

            <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                placeholder="Age"
                className="border rounded-lg px-2 w-24"
            />    
             
       
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 hover:bg-blue-700">Add</button>


        </form>
    );
}   

