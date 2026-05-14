import React, { useState } from 'react';

// Yeni prop ekledik: onEdit
const ProgramCard = ({ program, onDelete, onEdit }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="col-md-6 col-lg-4 mb-4"> {/* mb-5 yerine mb-4 yaptım daha sıkı dursun */}
      <div className="card card-custom h-100">
        <div className="position-relative">
            <img src={program.img} className="card-img-top" alt={program.title} />
            <span className="position-absolute top-0 end-0 bg-warning text-dark fw-bold px-3 py-1 m-2 rounded-pill">
                {program.duration}
            </span>
            
            {/* DÜZENLEME BUTONU (Resmin sol üstünde) */}
            <button 
                className="btn btn-dark btn-sm position-absolute top-0 start-0 m-2 rounded-circle"
                style={{width: '35px', height: '35px', border: '1px solid #ff5e00'}}
                onClick={() => onEdit(program)} // Tıklanınca bu programı forma yolla
                title="Düzenle">
                <i className="fa-solid fa-pen text-orange"></i>
            </button>
        </div>
        
        <div className="card-body p-4 d-flex flex-column">
          <h5 className="card-title fw-bold text-white mb-2">{program.title}</h5>
          <p className="card-text text-secondary small mb-4">{program.desc}</p>
          
          {showDetails && (
              <div className="bg-dark p-3 rounded mb-3 border border-secondary">
                  <h6 className="text-orange mb-2 text-uppercase" style={{fontSize: '0.8rem'}}><i className="fa-solid fa-bolt"></i> Plan:</h6>
                  <small className="text-light" style={{whiteSpace: 'pre-line', fontSize: '0.85rem'}}>
                    {program.details || "Detay yok."}
                  </small>
              </div>
          )}

          <div className="mt-auto d-flex gap-2">
            <button 
                className="btn btn-outline-light flex-grow-1 btn-sm"
                onClick={() => setShowDetails(!showDetails)}>
                {showDetails ? 'GİZLE' : 'İNCELE'}
            </button>
            <button 
                className="btn btn-outline-danger btn-sm px-3" 
                onClick={() => onDelete(program.id)}>
                <i className="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;