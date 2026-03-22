import React from 'react'
import Routings from './PageRouting/Routings'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routings />
      </main>
    </div>
  )
}

export default App