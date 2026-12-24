import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import DecisionView from './components/DecisionView'
import { getStartData, makeDecision } from './data'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('decisions'))
    return Array.isArray(saved) ? saved : getStartData()
  } catch {
    return getStartData()
  }
}

function App() {
  const [decisions, setDecisions] = useState(load)
  const [activeId, setActiveId] = useState(() => decisions[0]?.id)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const active = decisions.find((d) => d.id === activeId)

  useEffect(() => {
    localStorage.setItem('decisions', JSON.stringify(decisions))
  }, [decisions])

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  function addDecision(title) {
    if (decisions.some((d) => d.title.toLowerCase() === title.toLowerCase())) return 'This decision already exists'
    const decision = makeDecision(title)
    setDecisions([...decisions, decision])
    setActiveId(decision.id)
    setMenuOpen(false)
  }

  function updateDecision(id, change) {
    setDecisions((list) => list.map((d) => (d.id === id ? change(d) : d)))
  }

  function deleteDecision(id) {
    if (!window.confirm('Delete this decision?')) return
    const rest = decisions.filter((d) => d.id !== id)
    setDecisions(rest)
    setActiveId(rest[0]?.id)
  }

  function selectDecision(id) {
    setActiveId(id)
    setMenuOpen(false)
  }

  return (
    <div className="flex min-h-screen w-full justify-center bg-white md:items-center md:bg-slate-100 dark:bg-slate-900 dark:md:bg-slate-950">
      <div className="flex w-full flex-col overflow-hidden bg-white md:min-h-[364px] md:w-[700px] md:flex-row md:rounded-[16px] md:shadow-xl dark:bg-slate-900 dark:text-white">
        <div className="flex h-[60px] w-full shrink-0 items-center justify-center md:hidden">
          <div className="flex w-[86.7%] items-center text-[23px] text-muted">
            <button className="cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>☰ My Decisions</button>
          </div>
        </div>

        <Sidebar decisions={decisions} activeId={activeId} open={menuOpen} dark={dark}
          onSelect={selectDecision} onAdd={addDecision} onTheme={() => setDark(!dark)} />

        {active ? (
          <DecisionView key={active.id} decision={active} dark={dark} onTheme={() => setDark(!dark)} onUpdate={updateDecision} onDelete={deleteDecision}
            titleTaken={(name, skipId) => decisions.some((d) => d.id !== skipId && d.title.toLowerCase() === name.toLowerCase())} />
        ) : (
          <div className="flex min-h-[300px] flex-1 flex-col items-center justify-center gap-[8px] text-center">
            <h2 className="text-[20px] font-bold">No decisions yet</h2>
            <p className="text-[14px] text-slate-500">Create your first one from “My Decisions”.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
