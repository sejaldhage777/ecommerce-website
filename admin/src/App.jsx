
// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Navbar from './Components/Navbar/Navbar'
// import Admin from './Pages/Admin/Admin'

// const App = () => {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/admin/*" element={<Admin />} />
//       </Routes>
//     </>
//   )
// }

// export default App
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Admin from './Pages/Admin/Admin'

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/admin/addproduct" />} />

        {/* Admin routes */}
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </>
  )
}

export default App
