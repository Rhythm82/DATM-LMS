export default function RoleToggle({ role, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2 rounded-full border border-slate-200/70 bg-white/80 p-1 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
      {['STUDENT', 'LIBRARIAN'].map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`rounded-full px-4 py-2.5 font-medium transition ${role === item ? 'bg-sky-300 text-slate-950 shadow-lg shadow-sky-300/20' : 'hover:bg-slate-100 dark:hover:bg-white/10'}`}
        >
          {item === 'STUDENT' ? 'Student' : 'Librarian'}
        </button>
      ))}
    </div>
  )
}
