import { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        age: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false); // Untuk UX saat loading
    const [errors, setErrors] = useState({}); // Untuk menyimpan error validasi client

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Hapus pesan error saat user mulai mengetik lagi
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    // --- STEP 2: CLIENT-SIDE VALIDATION LOGIC ---
    const validateForm = () => {
        let newErrors = {};
        if (formData.username.length < 3) newErrors.username = 'Username minimal 3 karakter';
        if (formData.password.length < 8) newErrors.password = 'Password minimal 8 karakter';
        if (Number(formData.age) < 1) newErrors.age = 'Umur harus lebih dari 0';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Return true jika tidak ada error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        // Jalankan validasi client dulu
        if (!validateForm()) return;

        setLoading(true);
        try {
            const dataToSubmit = { ...formData, age: Number(formData.age) };
            const response = await axios.post('http://localhost:5000/api/users/register', dataToSubmit);

            setMessage(`Sukses: ${response.data.username} berhasil terdaftar!`);
            setFormData({ username: '', email: '', password: '', age: '' });
        } catch (error) {
            // Menangkap error dari Centralized Error Handler di Backend
            setMessage(error.response?.data?.message || 'Terjadi kesalahan pada server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
            <h2>Registrasi User</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
                    {errors.username && <p style={{ color: 'red', fontSize: '12px' }}>{errors.username}</p>}
                </div>

                <div>
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                </div>

                <div>
                    <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                    {errors.password && <p style={{ color: 'red', fontSize: '12px' }}>{errors.password}</p>}
                </div>

                <div>
                    <input type="number" name="age" placeholder="Umur" value={formData.age} onChange={handleChange} required />
                    {errors.age && <p style={{ color: 'red', fontSize: '12px' }}>{errors.age}</p>}
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Sedang Mendaftar...' : 'Daftar'}
                </button>
            </form>

            {message && (
                <div style={{ marginTop: '20px', color: message.includes('Sukses') ? 'green' : 'red' }}>
                    {message}
                </div>
            )}
        </div>
    );
};

export default Register;