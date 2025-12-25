import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem('loggedInUser');
    if (!username) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/', { replace: true });
  };

  const username = localStorage.getItem('loggedInUser') || 'User';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center justify-center p-4 text-white">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold">👋</span>
        </div>
        <h1 className="text-3xl font-bold mb-2">Halo, kak {username}!</h1>
        <p className="text-gray-300 mb-6">
         selamat datang di dashboard latihan
        </p>
        

        <button
          onClick={handleLogout}
          className="w-full py-3 px-6 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-200 transform hover:scale-[1.02]"
        >
Keluar
        </button>
      </div>
    </div>
  );
}