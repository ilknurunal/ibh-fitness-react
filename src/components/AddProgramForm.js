import React, { useState, useEffect } from 'react';

// Prop olarak 'programToEdit' (düzenlenecek veri) ve 'cancelEdit' alıyoruz
const AddProgramForm = ({ onAdd, onUpdate, programToEdit, cancelEdit }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [duration, setDuration] = useState('');
  const [details, setDetails] = useState('');

  // SİHİR BURADA: Eğer düzenlenecek bir veri geldiyse, kutucukları doldur
  useEffect(() => {
    if (programToEdit) {
      setTitle(programToEdit.title);
      setDesc(programToEdit.desc);
      setDuration(programToEdit.duration);
      setDetails(programToEdit.details || '');
    } else {
      // Düzenleme bittiyse veya iptal edildiyse kutuları temizle
      setTitle('');
      setDesc('');
      setDuration('');
      setDetails('');
    }
  }, [programToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Resim mantığı: Düzenliyorsak eski resim kalsın, ekliyorsak yeni resim gelsin
    const imgData = programToEdit ? programToEdit.img : `https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&random=${Math.random()}`;

    const formData = { 
        title, 
        desc, 
        duration, 
        details, 
        img: imgData 
    };

    if (programToEdit) {
      // GÜNCELLEME İŞLEMİ (ID'yi de gönderiyoruz)
      onUpdate({ ...formData, id: programToEdit.id });
    } else {
      // EKLEME İŞLEMİ
      onAdd(formData);
    }
    
    // Formu temizle
    setTitle(''); setDesc(''); setDuration(''); setDetails('');
  };

  return (
    // 'card' yerine 'card form-card' yazdık ki CSS işlesin
    <div className="card form-card p-4 mb-5 rounded-3">
      <h4 className="text-orange mb-3">
        {programToEdit ? <><i className="fa-solid fa-pen-to-square"></i> Programı Düzenle</> : <><i className="fa-solid fa-plus-circle"></i> Yeni Ekle</>}
      </h4>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-2"><label className="form-label">Adı</label><input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
        <div className="mb-2"><label className="form-label">Kısa Açıklama</label><input type="text" className="form-control" value={desc} onChange={(e) => setDesc(e.target.value)} required /></div>
        <div className="mb-2"><label className="form-label">Süre</label><input type="text" className="form-control" value={duration} onChange={(e) => setDuration(e.target.value)} required /></div>
        
        <div className="mb-3">
            <label className="form-label">Antrenman İçeriği</label>
            <textarea className="form-control" rows="3" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Örn: 1. Bench Press..."></textarea>
        </div>
        
        {/* Butonlar: Düzenleme modundaysak İptal butonu da çıksın */}
        <div className="d-grid gap-2">
            <button type="submit" className="btn btn-orange">
                {programToEdit ? 'GÜNCELLEMEYİ KAYDET' : 'LİSTEYE EKLE'}
            </button>
            
            {programToEdit && (
                <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
                    VAZGEÇ
                </button>
            )}
        </div>
      </form>
    </div>
  );
};

export default AddProgramForm;