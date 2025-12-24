function Input({ placeholder, id, label, type = "text", value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label 
        htmlFor={id} 
        className="text-sm font-medium text-slate-600 ml-1"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border ${
            error ? 'border-red-400 focus:ring-red-500/20 focus:border-red-500' : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
          } rounded-xl outline-none transition-all duration-200 placeholder:text-slate-400 text-slate-700 shadow-sm`}
        />
        {error && (
          <p className="mt-1 text-xs font-medium text-red-500 ml-1 animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Input;
