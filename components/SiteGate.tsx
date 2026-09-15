"use client"

import { useEffect, useState, type FormEvent } from "react"

const STORAGE_KEY = "courtpass-site-access"
const ACCESS_CODE = process.env.NEXT_PUBLIC_SITE_ACCESS_CODE || ""

export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [checked, setChecked] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [code, setCode] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!ACCESS_CODE || window.localStorage.getItem(STORAGE_KEY) === ACCESS_CODE) {
      setUnlocked(true)
    }
    setChecked(true)
  }, [])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (code.trim().toUpperCase() === ACCESS_CODE.toUpperCase()) {
      window.localStorage.setItem(STORAGE_KEY, ACCESS_CODE)
      setUnlocked(true)
    } else {
      setError(true)
    }
  }

  // Nothing renders until we've checked localStorage — avoids a flash of
  // real content before the gate can kick in, and means the site's actual
  // markup never appears in the static HTML crawlers/bots see either.
  if (!checked) return null
  if (unlocked) return <>{children}</>

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-surface border border-border rounded-2xl p-8 text-center"
      >
        <h1 className="font-playfair text-2xl text-text mb-2">CourtPass</h1>
        <p className="text-text2 text-sm mb-6">
          Deze site is nog niet openbaar. Vul de toegangscode in.
        </p>
        <input
          type="password"
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            setError(false)
          }}
          placeholder="Toegangscode"
          autoFocus
          className="w-full bg-surface2 border border-border rounded-lg px-4 py-3 text-text text-center tracking-widest mb-3 focus:outline-none focus:border-lime"
        />
        {error && <p className="text-red-400 text-sm mb-3">Onjuiste code, probeer opnieuw.</p>}
        <button
          type="submit"
          className="w-full bg-lime text-dark font-medium rounded-lg py-3 hover:opacity-90 transition"
        >
          Ga verder
        </button>
      </form>
    </div>
  )
}
