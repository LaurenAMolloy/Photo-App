import './SearchBar.css'
import { useState } from 'react'

function Search({ onSubmit }) {
    const [term, setTerm] = useState('');

    const handleFormSubmit = (event) => {
        event.preventDefault();

        //Passing state term up to app!
        onSubmit(term);
    };

    const handleChange = (event) => {
       setTerm(event.target.value)
    }

    return (
        <div className="search-bar">
            <form onSubmit={handleFormSubmit}>
                <label>Enter Search</label>
                <input value={term} onChange={handleChange} />
            </form>
        </div>
    )
}

export default Search