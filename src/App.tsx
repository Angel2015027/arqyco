import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProposalSwitcher, { type ProposalId } from './components/shared/ProposalSwitcher'
import ProposalOne from './components/proposals/ProposalOne'
import ProposalTwo from './components/proposals/ProposalTwo'
import ProposalThree from './components/proposals/ProposalThree'

const STORAGE_KEY = 'arqco-proposal'

function readInitial(): ProposalId {
  const fromHash = Number(window.location.hash.match(/^#p([123])$/)?.[1])
  if (fromHash) return fromHash as ProposalId
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY))
    if (saved === 1 || saved === 2 || saved === 3) return saved
  } catch {
    /* almacenamiento no disponible */
  }
  return 1
}

export default function App() {
  const [proposal, setProposal] = useState<ProposalId>(readInitial)
  const [hidden, setHidden] = useState(false)

  const change = useCallback((id: ProposalId) => {
    setProposal(id)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    try {
      localStorage.setItem(STORAGE_KEY, String(id))
    } catch {
      /* noop */
    }
  }, [])

  // Atajos: 1 / 2 / 3 cambian de propuesta, H oculta la barra
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select, [contenteditable="true"]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '1' || e.key === '2' || e.key === '3') change(Number(e.key) as ProposalId)
      if (e.key.toLowerCase() === 'h') setHidden((h) => !h)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [change])

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={proposal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {proposal === 1 && <ProposalOne />}
          {proposal === 2 && <ProposalTwo />}
          {proposal === 3 && <ProposalThree />}
        </motion.div>
      </AnimatePresence>
      <ProposalSwitcher current={proposal} onChange={change} hidden={hidden} onToggleHidden={() => setHidden((h) => !h)} />
    </>
  )
}
