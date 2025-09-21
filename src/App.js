import { useState } from 'react';
import './App.css';

function App() {
  const initialState = {
    prefix: '',
    firstName: '',
    lastName: '',
    photoURL: '',
    workHistory: '',
    pastAchievements: '',
    ministerPosition: '',
    ministry: '',
    party: '',
    notes: ''
  };

  const [mp, setMp] = useState(initialState);

  const handleChange = (e) => {
    setMp({ ...mp, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(mp);
    alert('บันทึกข้อมูลเรียบร้อย!');
  };

  const handleReset = () => setMp(initialState);

  return (
    <div className="container">
      <h1 className="title">ทำเนียบสมาชิกสภาผู้แทนราษฎร</h1>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-row">
          <label>คำนำหน้า:</label>
          <select name="prefix" value={mp.prefix} onChange={handleChange}>
            <option value="">เลือกคำนำหน้า</option>
            <option value="นาย">นาย</option>
            <option value="นาง">นาง</option>
            <option value="นางสาว">นางสาว</option>
          </select>
        </div>

        <div className="form-row">
          <label>ชื่อ:</label>
          <input type="text" name="firstName" value={mp.firstName} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>นามสกุล:</label>
          <input type="text" name="lastName" value={mp.lastName} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>รูปถ่าย (URL):</label>
          <input type="text" name="photoURL" value={mp.photoURL} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>ประวัติการทำงาน:</label>
          <textarea name="workHistory" value={mp.workHistory} onChange={handleChange}></textarea>
        </div>

        <div className="form-row">
          <label>ผลงานที่ผ่านมา:</label>
          <textarea name="pastAchievements" value={mp.pastAchievements} onChange={handleChange}></textarea>
        </div>

        <div className="form-row">
          <label>ตำแหน่งรัฐมนตรี:</label>
          <input type="text" name="ministerPosition" value={mp.ministerPosition} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>กระทรวง:</label>
          <input type="text" name="ministry" value={mp.ministry} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>สังกัดพรรค:</label>
          <input type="text" name="party" value={mp.party} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>บันทึก:</label>
          <textarea name="notes" value={mp.notes} onChange={handleChange}></textarea>
        </div>

        <div className="buttons">
          <button type="submit" className="btn-submit">บันทึกข้อมูล</button>
          <button type="button" onClick={handleReset} className="btn-reset">ล้างฟอร์ม</button>
        </div>
      </form>

      <hr />

      <h2 className="subtitle">ตัวอย่างข้อมูลสมาชิกสภา</h2>
      <div className="preview-container">
        {mp.photoURL && <img src={mp.photoURL} alt="สมาชิกสภา" className="preview-img" />}
        <pre className="preview-json">{JSON.stringify(mp, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App;
