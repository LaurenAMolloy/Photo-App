import React from 'react'
import Search from './components/Search.jsx';

function App() {
    const handleSubmit = (term) => {
        console.log(term)
    }
    return (
    <div>
        <Search onSubmit={handleSubmit} />
    </div>
    )
}

export default App