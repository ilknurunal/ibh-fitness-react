import React, { useState, useEffect } from 'react';
// import ProgramList from '../components/ProgramList'; // Bunu sildik, artık gerek yok
import AddProgramForm from '../components/AddProgramForm';
import ProgramCard from '../components/ProgramCard'; // <--- İŞTE EKSİK OLAN SATIR BUYDU!

const ProgramsPage = () => {
  const [programs, setPrograms] = useState([]);
  const [editingProgram, setEditingProgram] = useState(null); 
  
  const API_URL = "http://localhost:3001/programs";

  useEffect(() => { fetchPrograms(); }, []);

  const fetchPrograms = async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setPrograms(data);
    } catch (err) {
        console.log("Veri çekilemedi.");
    }
  };

  const addProgram = async (newProgram) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProgram),
    });
    const data = await response.json();
    setPrograms([...programs, data]);
  };

  const updateProgram = async (updatedProgram) => {
    await fetch(`${API_URL}/${updatedProgram.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProgram),
    });

    setPrograms(programs.map((p) => (p.id === updatedProgram.id ? updatedProgram : p)));
    setEditingProgram(null);
  };

  const deleteProgram = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setPrograms(programs.filter((p) => p.id !== id));
  };

  return (
    <div className="container mt-5">
      <div className="row">
        {/* SOL TARAF: FORM */}
        <div className="col-lg-4 mb-4">
          <AddProgramForm 
            onAdd={addProgram} 
            onUpdate={updateProgram} 
            programToEdit={editingProgram}
            cancelEdit={() => setEditingProgram(null)}
          />
        </div>

        {/* SAĞ TARAF: LİSTE */}
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-warning pb-2">
             <h3 className="text-white m-0">Antrenman Kataloğu</h3>
             <span className="badge bg-dark border border-secondary">{programs.length} Program</span>
          </div>
          
          <div className="row">
            {programs.map((prog) => (
                <ProgramCard 
                    key={prog.id} 
                    program={prog} 
                    onDelete={deleteProgram}
                    onEdit={setEditingProgram} 
                />
            ))}
            {programs.length === 0 && <p className="text-muted text-center mt-5">Yükleniyor veya veri yok...</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramsPage;