import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { currentUser, dbUser, setDbUser } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    landmark: '',
    pincode: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Load their existing data into the form when the page loads
  useEffect(() => {
    if (dbUser) {
      setFormData({
        name: dbUser.name || '',
        address: dbUser.savedAddress?.address || '',
        landmark: dbUser.savedAddress?.landmark || '',
        pincode: dbUser.savedAddress?.pincode || ''
      });
    }
  }, [dbUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage('');

    try {
      const response = await fetch('https://sri-anjaneya-backend.onrender.com/api/users/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: currentUser.phoneNumber,
          name: formData.name,
          savedAddress: {
            address: formData.address,
            landmark: formData.landmark,
            pincode: formData.pincode
          }
        })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setDbUser(updatedUser); // This instantly updates the Navbar!
        setMessage('Profile updated successfully!');
      } else {
        setMessage('Failed to update profile.');
      }
    } catch (error) {
      console.error(error);
      setMessage('Server error. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // If they aren't logged in, don't show the page
  if (!currentUser) {
    return <div className="text-center py-20 text-xl">Please log in to view your profile.</div>;
  }

  return (
    <div className="py-10 max-w-2xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-orange-900 mb-8 border-b-2 border-orange-200 pb-2">
        My Profile
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-md border border-orange-100">
        <div className="mb-6 bg-orange-50 p-4 rounded-lg border border-orange-100 flex items-center gap-3">
          <span className="text-2xl">📱</span>
          <div>
            <p className="text-sm text-gray-500 font-medium">Verified Mobile Number</p>
            <p className="text-lg font-bold text-gray-800">{currentUser.phoneNumber}</p>
          </div>
        </div>

        {message && (
          <div className={`p-4 mb-6 rounded-md ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-bold mb-2">Full Name</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleChange} required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="e.g., Akhil Chowdari"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-800 mt-8 mb-4 border-b pb-2">Default Delivery Address</h3>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Complete Address</label>
            <textarea 
              name="address" value={formData.address} onChange={handleChange} rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="House No, Building, Street, Area"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2">Landmark</label>
              <input 
                type="text" name="landmark" value={formData.landmark} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2">Pincode</label>
              <input 
                type="text" name="pincode" value={formData.pincode} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>

          <button 
            type="submit" disabled={isSaving}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-md transition-colors disabled:bg-orange-400 mt-4"
          >
            {isSaving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;