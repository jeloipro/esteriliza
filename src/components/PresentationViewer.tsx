'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Download, BarChart3, Clock } from 'lucide-react'
import { slides } from '@/data/slides'

export default function PresentationViewer() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPresenterMode, setIsPresenterMode] = useState(false)
  const [isPresentationMode, setIsPresentationMode] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [timerRunning, setTimerRunning] = useState(false)

  // Elapsed time timer for presenter mode
  useEffect(() => {
    if (!timerRunning || isPresentationMode) return
    
    const interval = setInterval(() => {
      setElapsedTime(t => t + 1)
    }, 1000)
    
    return () => clearInterval(interval)
  }, [timerRunning, isPresentationMode])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
      if (e.key === 'p' || e.key === 'P') togglePresenterMode()
      if (e.key === 'Escape') setIsPresentationMode(false)
      if (e.key === 't' || e.key === 'T') setTimerRunning(!timerRunning)
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [timerRunning, isPresenterMode])

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1)
  }

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const togglePresenterMode = () => {
    setIsPresenterMode(!isPresenterMode)
    setTimerRunning(false)
  }

  const exportToPDF = () => {
    window.print()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const Slide = slides[currentSlide]
  const nextSlideData = currentSlide < slides.length - 1 ? slides[currentSlide + 1] : null

  // Presenter Mode: Split view with notes and next slide
  if (isPresenterMode) {
    return (
      <div className="w-screen h-screen bg-gray-900 flex flex-col overflow-hidden">
        {/* Timer Bar */}
        <div className="bg-black px-6 py-2 flex justify-between items-center border-b border-gray-700">
          <div className="text-white text-sm font-semibold">
            Slide {currentSlide + 1} de {slides.length}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTimerRunning(!timerRunning)}
              className="flex items-center gap-2 px-3 py-1 bg-bioxxi-primary text-white rounded text-sm hover:bg-blue-900"
            >
              <Clock size={16} /> {formatTime(elapsedTime)}
            </button>
            <button
              onClick={() => {
                setElapsedTime(0)
                setTimerRunning(false)
              }}
              className="px-3 py-1 bg-gray-700 text-white rounded text-sm hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Main Content: 3-column layout */}
        <div className="flex flex-1 gap-4 p-4 overflow-hidden">
          {/* Main Slide (Large) */}
          <div className="flex-1 flex flex-col">
            <div className="flex-1 bg-white rounded-lg shadow-xl overflow-auto p-8">
              <Slide.component />
            </div>
          </div>

          {/* Right Panel: Notes + Next Slide */}
          <div className="w-80 flex flex-col gap-4 overflow-hidden">
            {/* Speaker Notes */}
            <div className="flex-1 bg-yellow-50 rounded-lg shadow p-4 border-l-4 border-bioxxi-warning overflow-y-auto">
              <h3 className="font-bold text-sm text-bioxxi-primary mb-3">📝 Notas:</h3>
              <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">
                {Slide.notes || 'Sem notas para este slide'}
              </p>
            </div>

            {/* Next Slide Preview */}
            {nextSlideData && (
              <div className="bg-gray-800 rounded-lg shadow p-3 border border-gray-600 overflow-hidden">
                <h4 className="text-xs font-bold text-white mb-2">Próximo slide:</h4>
                <div className="bg-white rounded p-3 h-32 overflow-hidden shadow-inner">
                  <div className="scale-75 origin-top-left text-xs">
                    <nextSlideData.component />
                  </div>
                </div>
              </div>
            )}

            {/* Control Buttons */}
            <div className="flex gap-2">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex-1 px-2 py-2 bg-bioxxi-primary text-white rounded text-xs hover:bg-blue-900 disabled:opacity-50"
              >
                ← Ant
              </button>
              <button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="flex-1 px-2 py-2 bg-bioxxi-primary text-white rounded text-xs hover:bg-blue-900 disabled:opacity-50"
              >
                Próx →
              </button>
              <button
                onClick={() => setIsPresenterMode(false)}
                className="flex-1 px-2 py-2 bg-red-600 text-white rounded text-xs hover:bg-red-700"
              >
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* Help Footer */}
        <div className="bg-black text-gray-400 text-xs px-4 py-2 border-t border-gray-700">
          <p>Teclas: ← → Navegar | T: Timer | ESC: Sair | Clique em Sair para voltarà visualização normal</p>
        </div>
      </div>
    )
  }

  // Presentation Mode: Full screen (main slide only)
  if (isPresentationMode) {
    return (
      <div 
        className="w-screen h-screen bg-black flex items-center justify-center cursor-none"
        onClick={nextSlide}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === ' ') nextSlide()
          if (e.key === 'ArrowLeft') prevSlide()
          if (e.key === 'Escape') setIsPresentationMode(false)
        }}
        tabIndex={0}
      >
        <div className="w-11/12 h-5/6 bg-white rounded-lg shadow-2xl p-12 flex flex-col">
          <div className="flex-1 overflow-auto">
            <Slide.component />
          </div>
          <div className="text-xs text-gray-500 text-center mt-4 border-t pt-2">
            Slide {currentSlide + 1} de {slides.length} | ESC para sair
          </div>
        </div>
      </div>
    )
  }

  // Normal Mode: Editing view
  return (
    <div className="min-h-screen bg-gradient-to-br from-bioxxi-light to-gray-100">
      {/* Header */}
      <header className="bg-bioxxi-primary text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <BarChart3 size={32} />
            <div>
              <h1 className="text-2xl font-bold">BIOXXI VB6</h1>
              <p className="text-sm text-blue-200">Plano de Remediação e Modernização</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded">
              Slide {currentSlide + 1} de {slides.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-8 px-4">
        {/* Slide Display */}
        <div className="bg-white rounded-lg shadow-2xl p-12 min-h-96 mb-8 animate-fadeIn overflow-auto max-h-[500px]">
          <Slide.component />
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-4 py-2 bg-bioxxi-primary text-white rounded-lg hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft size={20} /> Anterior
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsPresentationMode(true)}
              className="flex items-center gap-2 px-4 py-2 bg-bioxxi-success text-white rounded-lg hover:bg-green-700 transition"
              title="Pressione P ou clique para modo apresentação"
            >
              <Maximize2 size={20} /> Apresentação
            </button>
            <button
              onClick={togglePresenterMode}
              className="flex items-center gap-2 px-4 py-2 bg-bioxxi-warning text-black rounded-lg hover:bg-yellow-400 transition"
              title="Modo apresentador com notas, timer e preview"
            >
              <BarChart3 size={20} /> {isPresenterMode ? 'Ocultar' : 'Modo Apresentador'}
            </button>
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              title="Exportar para PDF (impressão)"
            >
              <Download size={20} /> PDF
            </button>
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-4 py-2 bg-bioxxi-primary text-white rounded-lg hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Próximo <ChevronRight size={20} />
          </button>
        </div>

        {/* Slide Thumbnails */}
        <div className="bg-white rounded-lg shadow p-4 mb-8">
          <p className="text-sm font-semibold text-gray-600 mb-3">Navegação rápida:</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 px-3 py-1 rounded text-sm font-medium transition ${
                  index === currentSlide
                    ? 'bg-bioxxi-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Presenter Notes */}
        {Slide.notes && (
          <div className="mt-8 bg-yellow-50 border-l-4 border-bioxxi-warning rounded-lg p-6">
            <h3 className="font-bold text-lg text-bioxxi-primary mb-3">📝 Notas do Apresentador:</h3>
            <p className="text-gray-700 leading-relaxed">{Slide.notes}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-bioxxi-primary text-white text-center py-4 mt-12 text-sm">
        <p>Apresentação Executiva - BIOXXI VB6 | Maio 2026 | Confidencial</p>
        <p className="text-blue-300 text-xs mt-1">
          Teclas: ← → ou Espaço para navegar | P: Modo apresentação | A: Modo apresentador com notas | Ctrl+P: Imprimir/PDF
        </p>
      </footer>
    </div>
  )
}
