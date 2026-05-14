import React from 'react';
import ProgramCard from './ProgramCard';

const ProgramList = ({ programs, onDelete }) => {
  return (
    <div className="row">
      {programs.map((program) => (
        <ProgramCard 
          key={program.id} 
          program={program} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default ProgramList;