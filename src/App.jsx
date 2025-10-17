import React from 'react'
import { useRoutes } from 'react-router-dom'
import routes from './core/routes/routes'

export default function App() {
  const _router = useRoutes(routes)
  return _router
}
