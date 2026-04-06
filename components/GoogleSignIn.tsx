import Image from "next/image";

const GoogleSignIn = () => {
  return (
    <div>
      <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 mb-5 hover:bg-gray-50 transition-colors bg-white shadow-sm">
        <div className="relative w-5 h-5">
          <Image
            src="/images/google.svg"
            alt="Google"
            fill
            className="object-contain"
          />
        </div>
        <span className="text-gray-700 text-sm font-medium">
          Or sign-in with google
        </span>
      </button>

      <div className="relative flex items-center my-6">
        <div className="grow border-t border-gray-200"></div>
        <span className="shrink mx-4 text-gray-400 text-xs uppercase tracking-wide">
          or
        </span>
        <div className="grow border-t border-gray-200"></div>
      </div>
    </div>
  );
};

export default GoogleSignIn;
