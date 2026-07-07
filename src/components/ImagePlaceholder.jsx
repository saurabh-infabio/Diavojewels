export default function ImagePlaceholder({ label, className = '', ratio = 'aspect-video' }) {
  return (
    <div className={`img-placeholder ${ratio} ${className}`}>
      <div className="img-placeholder-label px-4">
        <div className="w-8 h-px bg-gold/30 mx-auto mb-3" />
        {label}
        <div className="w-8 h-px bg-gold/30 mx-auto mt-3" />
      </div>
    </div>
  )
}
