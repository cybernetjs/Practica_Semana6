const ProductCard = ({ product, children }) => {
  const { title, price, thumbnail, rating, stock, category, discountPercentage } = product

  const discountedPrice = (price * (1 - discountPercentage / 100)).toFixed(2)

  const isLowStock = stock < 10

  return (
    <div className="card product-card fade-up">
      <div className="product-img-wrap">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="product-img"
            loading="lazy"
          />
        ) : (
          <div className="product-img-placeholder">Sin imagen</div>
        )}

        {discountPercentage > 0 && (
          <span className="badge badge-error product-discount-badge">
            -{Math.round(discountPercentage)}%
          </span>
        )}
      </div>

      <div className="product-info">
        <span className="badge badge-accent" style={{ marginBottom: 8, display: 'inline-block' }}>
          {category}
        </span>

        <h3 className="product-title" title={title}>{title}</h3>

        <div className="product-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${star <= Math.round(rating) ? 'star-filled' : 'star-empty'}`}
            >
              *
            </span>
          ))}
          <span className="rating-value">{rating}</span>
        </div>

        <div className="product-prices">
          <span className="price-current">${discountedPrice}</span>
          {discountPercentage > 0 && (
            <span className="price-original">${price}</span>
          )}
        </div>

        <p className={`product-stock ${isLowStock ? 'stock-low' : 'stock-ok'}`}>
          {isLowStock
            ? `Stock bajo: ${stock}`
            : `Stock: ${stock} disponibles`
          }
        </p>

        {children}
      </div>
    </div>
  )
}

export default ProductCard
