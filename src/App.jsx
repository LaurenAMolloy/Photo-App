import React from 'react'
import { useState } from 'react'
import Search from './components/Search.jsx';
import ImageList from './components/ImageList.jsx'
import searchImages from './api.jsx'

function App() {
    const [images, setImages] = useState([]);

    const handleSubmit = async (term) => {
        const result = await searchImages(term);
        setImages(result)
    }

    return (
    <div>
        <Search onSubmit={handleSubmit} />
        <ImageList images={images} />
    </div>
    )
}

export default App