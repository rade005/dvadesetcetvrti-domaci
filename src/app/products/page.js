"use client"

import {useState, useEffect} from "react";
import {collection, getDocs, addDoc, deleteDoc, updateDoc, doc} from "firebase/firestore";
import { db } from "@/app/firebase/firebase";

export default function ProizvodiCRUD() {
    const [proizvodi, setProizvodi] = useState([]);
    const [ime, setIme] = useState("");
    const [cena, setCena] = useState("");
    const [editId, setEditId] = useState(null);

    const proizvodiRef = collection(db, "proizvodi");

    const fetchProizvodi = async () => {
        const snapshot = await getDocs(proizvodiRef);

        const data = snapshot.docs.map(doc => ({
            id: doc.id, ...doc.data(),
        }));

        setProizvodi(data);
    };

        useEffect(() => {
            fetchProizvodi();
        }, [])


    const addProizvod = async () => {
        if(!ime || !cena) return;

        await addDoc(proizvodiRef, {
            ime: ime,
            cena: Number(cena),
        });

        setIme("");
        setCena("");
        fetchProizvodi();
    }

    const deleteProizvod = async (id) => {
        await deleteDoc(doc(db, "proizvodi", id));
        fetchProizvodi();
    };

    const startEdit = (proizvod) => {
        setEditId(proizvod.id);
        setIme(proizvod.ime);
        setCena(proizvod.cena);
    };

    const updateProizvod = async () => {
        await updateDoc(doc(db, "proizvodi", editId), {
            ime: ime,
            cena: Number(cena),
        });
        setEditId(null);
        setIme("");
        setCena("");
        fetchProizvodi();
    }

    return (
        <>
           <h1>Proizvodi - CRUD</h1>

            <input type="text" placeholder="Ime proizvoda" value={ime}
                   onChange={(e) => setIme(e.target.value)} />

            <input type="number" placeholder="Cena" value={cena}
                   onChange={(e) => setCena(e.target.value)} />

            {editId ? (
                <button onClick={updateProizvod}>Update</button>
            ) : (
                <button onClick={addProizvod}>Add Proizvod</button>
            )}

            {proizvodi.map((p) => (
                <div key={p.id}>
                    <strong>{p.ime}</strong> - {p.cena} RSD
                    <button onClick={() => startEdit(p)}>Edit</button>
                    <button onClick={() => deleteProizvod(p.id)}>Delete</button>
                </div>
            ))}
        </>
    );
}