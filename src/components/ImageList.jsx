import './ImageList.css' 
import ImageShow from './ImageShow'

function ImageList({ images }){
    //id is applied to each item as the key prop!
    //This allows us to make mimimal updates if state changes
    const mappedImages = images.map((image) => {
        return <div key={image.id} >
                <ImageShow image={image} />
            </div>
    })
    return <div className="image-list">{mappedImages}</div>
}
    


export default ImageList