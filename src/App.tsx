import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            React + TypeScript + Tailwind
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            with shadcn/ui components
          </p>
          
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 mb-8">
            <div className="mb-6">
              <button
                onClick={() => setCount((count) => count + 1)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-200"
              >
                Count is {count}
              </button>
            </div>
            
            <p className="text-slate-600 dark:text-slate-300">
              Edit <code className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-sm font-mono">src/App.tsx</code> and save to test HMR
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">⚡ Vite</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Lightning-fast dev server and build tool
              </p>
            </div>
            
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2 text-purple-600">📘 TypeScript</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Full type safety and IntelliSense
              </p>
            </div>
            
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2 text-cyan-600">🎨 Tailwind</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Utility-first CSS framework
              </p>
            </div>
          </div>

          <div className="mt-8 text-sm text-slate-500 dark:text-slate-400">
            <p>Add shadcn/ui components with:</p>
            <code className="block mt-2 px-4 py-2 bg-slate-800 dark:bg-slate-700 text-slate-100 rounded font-mono">
              npx shadcn@latest add button
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
