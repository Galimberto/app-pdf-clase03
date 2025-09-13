import "./Gallery.css"

const Gallery = () => {
  const images =[
    "https://picsum.photos/150?random=1",
    "https://picsum.photos/150?random=2",
    "https://picsum.photos/150?random=3",
    "https://picsum.photos/150?random=4",
    "https://picsum.photos/150?random=5"
  ]
  
  return (
    <section className="gallery">
      {
        images.map((src,index) => (
          <img key={index} src={src} alt={`Imagen ${index + 1}`} />
        ))
      }
    </section>
  )
}

export default Gallery