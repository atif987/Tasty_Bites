import { useCallback, useEffect, useState } from "react"
import { Hero } from "./components/Hero"
import { Menu } from "./components/Menu"
import { Toast } from "./components/Toast"
import { FloatingWhatsApp } from "./components/FloatingWhatsApp"
import { initAnalytics } from "./lib/firebase"

type Page = "hero" | "menu"

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("hero")
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    window.setTimeout(() => {
      setToastMessage((prev: string | null) => (prev === message ? null : prev))
    }, 3000)
  }, [])

  useEffect(() => {
    void initAnalytics()
  }, [])

  return (
    <>
      {currentPage === "hero" && (
        <Hero
          onSeeMenu={() => setCurrentPage("menu")}
          onShowToast={showToast}
        />
      )}
      {currentPage === "menu" && (
        <Menu
          onBack={() => setCurrentPage("hero")}
        />
      )}
      {toastMessage && <Toast message={toastMessage} />}
      <FloatingWhatsApp />
    </>
  )
}

export default App

