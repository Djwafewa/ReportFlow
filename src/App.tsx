import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import FieldDataEntryPage from './pages/FieldDataEntryPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<FieldDataEntryPage />} />
        <Route path="/field-data" element={<FieldDataEntryPage />} />
      </Route>
    </Routes>
  )
}
