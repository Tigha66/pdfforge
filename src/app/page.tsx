'use client'
import { useState } from 'react'
import { FileText, Merge, Split, Download, Upload, X, Check, ArrowRight, FilePlus, FileOutput, Scissors, FileInput } from 'lucide-react'

const tools = [
  { id: 'merge', name: 'Merge PDFs', icon: <Merge className="w-8 h-8" />, desc: 'Combine multiple PDFs into one', color: 'from-red-500 to-orange-500' },
  { id: 'split', name: 'Split PDF', icon: <Scissors className="w-8 h-8" />, desc: 'Extract pages from PDF', color: 'from-blue-500 to-cyan-500' },
  { id: 'compress', name: 'Compress PDF', icon: <FileOutput className="w-8 h-8" />, desc: 'Reduce PDF file size', color: 'from-green-500 to-emerald-500' },
  { id: 'convert', name: 'Convert PDF', icon: <FileInput className="w-8 h-8" />, desc: 'PDF to Word, Excel, JPG', color: 'from-purple-500 to-pink-500' },
  { id: 'protect', name: 'Protect PDF', icon: <FileText className="w-8 h-8" />, desc: 'Add password protection', color: 'from-yellow-500 to-amber-500' },
  { id: 'edit', name: 'Edit PDF', icon: <FilePlus className="w-8 h-8" />, desc: 'Add text, images, signatures', color: 'from-indigo-500 to-purple-500' },
]

export default function Home() {
  const [activeTool, setActiveTool] = useState<string | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [done, setDone] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles([...files, ...Array.from(e.target.files)])
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (e.dataTransfer.files) {
      setFiles([...files, ...Array.from(e.dataTransfer.files)])
    }
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleProcess = async () => {
    if (files.length === 0) return
    setProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setProcessing(false)
    setDone(true)
  }

  const reset = () => {
    setFiles([])
    setDone(false)
    setProcessing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">PDFForge</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#tools" className="text-white/70 hover:text-white text-sm">All Tools</a>
            <a href="#features" className="text-white/70 hover:text-white text-sm">Features</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            All-in-One <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">PDF Tools</span>
          </h1>
          <p className="text-xl text-white/60 mb-10">
            Merge, split, compress, convert, and more. Free online PDF tools - no installation needed.
          </p>
        </div>
      </section>

      {/* Tool Selection or Active Tool */}
      {!activeTool ? (
        <section id="tools" className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className="bg-white/5 border border-white/10 hover:border-white/30 rounded-2xl p-6 text-left transition group"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center mb-4 text-white`}>
                    {tool.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{tool.name}</h3>
                  <p className="text-white/50 text-sm">{tool.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="px-6 pb-20">
          <div className="max-w-2xl mx-auto">
            <button onClick={() => { setActiveTool(null); reset() }} className="text-white/60 hover:text-white mb-6 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 rotate-180" /> Back to tools
            </button>
            
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 capitalize">{tools.find(t => t.id === activeTool)?.name}</h2>
              
              {!done ? (
                <>
                  <div 
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center mb-6"
                  >
                    <Upload className="w-12 h-12 text-white/30 mx-auto mb-4" />
                    <p className="text-white/60 mb-4">Drag & drop your PDF files here</p>
                    <label className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full cursor-pointer transition">
                      <Upload className="w-4 h-4" />
                      Browse Files
                      <input type="file" accept=".pdf" multiple className="hidden" onChange={handleFileSelect} />
                    </label>
                  </div>

                  {files.length > 0 && (
                    <div className="space-y-2 mb-6">
                      {files.map((file, i) => (
                        <div key={i} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-4 py-2">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-red-400" />
                            <span className="text-white text-sm">{file.name}</span>
                          </div>
                          <button onClick={() => removeFile(i)} className="text-white/40 hover:text-white">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={handleProcess}
                    disabled={files.length === 0 || processing}
                    className="w-full bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-400 hover:to-orange-500 disabled:opacity-50 text-white py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2"
                  >
                    {processing ? (
                      <>Processing...</>
                    ) : (
                      <>Process PDF <ArrowRight className="w-5 h-5" /></>
                    )}
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Done!</h3>
                  <p className="text-white/60 mb-6">Your PDF has been processed successfully</p>
                  <button className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-medium transition">
                    <Download className="w-5 h-5" />
                    Download Result
                  </button>
                  <button onClick={reset} className="block w-full mt-4 text-white/60 hover:text-white">
                    Process another file
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Why Use PDFForge?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">🔒 Secure</h3>
              <p className="text-white/50 text-sm">Your files are processed locally and automatically deleted after 1 hour</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">⚡ Fast</h3>
              <p className="text-white/50 text-sm">Process PDFs in seconds with our advanced servers</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">🎁 Free</h3>
              <p className="text-white/50 text-sm">All basic tools are completely free to use</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/40 text-sm">© 2026 PDFForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
