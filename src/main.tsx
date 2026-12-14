import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'
import App from './App'
import { profile, specialized } from './portfolio'

if (specialized) {
  document.title = 'Sebastian Gremm · ' + profile.role
  document.querySelector('meta[name="description"]')?.setAttribute('content', profile.about)
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
)
