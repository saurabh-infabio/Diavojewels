// Just drop your image file in src/assets/images/
// Then pass the imported image as `src` prop
// Example: import hero from '../assets/images/hero.jpg'
//          <Img src={hero} alt="Hero" className="rounded-2xl" />

export default function Img({ src, alt = '', className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-full object-cover ${className}`}
    />
  )
}
