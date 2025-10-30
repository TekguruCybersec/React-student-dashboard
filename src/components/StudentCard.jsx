import { use, useState } from "react";

export default function StudentCard({ student, onDelete , onEdit}) {
    const [edit,setEdit]= useState (false);
    const [draft, setDraft] = useState(student);

    return(
        <div className="rounded-xl border bg-white  p-4 rounded shadow-sm mb-4">
            {edit ? (
                <div className="flex justify-between space-y-2">
                    <div>
                        <h3 className="text-lg font-semi-bold ">{student.name}</h3>
                        <p className= "text-slate-600 text-sm" >:{student.email}</p>
                        <p className="text-slate-600 text-sm">Age: {student.age}</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() =>  setEdit(true)} className="bg-green-500 text-white px-4 py-2 hover:bg-green-700 mr-2">Edit</button>
                        <button onClick={() => onDelete(student._id)} className="bg-red-500 text-white px-4 py-2 hover:bg-red-700">Delete</button>
                    </div>
                </div>
            ):(
                <form>  
                    <input
                        className="border rounded-lg px=3 py-1 w-full"
                        value={draft.name}
                        onChange={(e) => setDraft({...draft, name: e.target.value})}/>
                    <input
                        className="border rounded-lg px=3 py-1 w-full"
                        value={draft.email}
                        onChange={(e) => setDraft({...draft, email: e.target.value})}
                    />
                    <input
                        className="border rounded-lg px=3 py-1 w-full"
                        value={draft.age}
                        onChange={(e) => setDraft({...draft, age:Number(e.target.value)})}
                    />
                    <div>
                       <button className="bg-blue-500 text-white px-4 py-2 hover:bg-green-700 mr-2">Save</button>
                       <button type="button" onClick={() => setEdit(false)} className="bg-gray-500 text-white px-4 py-2 hover:bg-gray-700">Cancel</button>
 
                    </div>

                </form>
            )}

        </div>



    );

}