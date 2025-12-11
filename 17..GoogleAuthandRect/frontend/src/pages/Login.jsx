export default function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8000/auth/google";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <h2 className="text-3xl font-bold mb-6">Login</h2>
      <button
        onClick={handleGoogleLogin}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg shadow-md transition"
      >
        Sign in with Google
      </button>
    </div>
  );
}
