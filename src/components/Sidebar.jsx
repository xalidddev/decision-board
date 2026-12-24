import { useState } from 'react'
import AddForm from './AddForm'

function Sidebar({ decisions, activeId, open, dark, onSelect, onAdd, onTheme }) {
  const [adding, setAdding] = useState(false)

  function handleAdd(title) {
    const problem = onAdd(title)
    if (!problem) setAdding(false)
    return problem
  }

  return (
    <aside className={`${open ? 'flex' : 'hidden'} w-full flex-col items-center bg-navy text-white md:flex md:w-[300px] md:shrink-0`}>
      <div className="flex h-[52px] w-[88%] shrink-0 items-center">
        <h1 className="text-[14px] uppercase tracking-[3px] text-[#9fb0e8]">My Decisions</h1>
      </div>

      {decisions.map((d) => (
        <button key={d.id} onClick={() => onSelect(d.id)}
          className={`flex h-[46px] w-[88%] shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-[16px] transition ${d.id === activeId ? 'bg-white/15' : 'text-blue-100 hover:bg-white/10'}`}>
          <span className="w-[90%] truncate text-left">{d.title}</span>
        </button>
      ))}

      <div className="flex w-[88%] flex-col items-center justify-end gap-[8px] min-h-[61px]">
        {adding ? (
          <AddForm placeholder="Your question" onAdd={handleAdd} onCancel={() => setAdding(false)} />
        ) : (
          <button onClick={() => setAdding(true)} className="h-[46px] w-full cursor-pointer rounded-[10px] border border-dashed border-blue-200/50 text-[16px] hover:bg-white/10">+ New decision</button>
        )}
      </div>
      <div className="h-[16px] shrink-0 md:flex-1" />
      <button className="hidden h-[40px] w-[88%] shrink-0 cursor-pointer text-right md:block" onClick={onTheme} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button>
    </aside>
  )
}

export default Sidebar
