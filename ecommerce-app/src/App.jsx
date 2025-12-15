import React, { useState, useEffect } from 'react';
import './App.css';

// Product data
const initialProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Noise-cancelling over-ear headphones with 30hr battery life",
    price: 129.99,
    category: "Electronics",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 2,
    name: "Classic Leather Jacket",
    description: "Genuine leather jacket for men and women",
    price: 189.99,
    category: "Fashion",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    description: "Track heart rate, sleep, and workouts with GPS",
    price: 249.99,
    category: "Electronics",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 4,
    name: "Organic Cotton T-Shirt",
    description: "Sustainable, comfortable cotton t-shirt in multiple colors",
    price: 29.99,
    category: "Fashion",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: false
  },
  {
    id: 5,
    name: "Designer Backpack",
    description: "Water-resistant backpack with laptop compartment",
    price: 89.99,
    category: "Accessories",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug Set",
    description: "Set of 4 handmade ceramic mugs with unique designs",
    price: 45.99,
    category: "Home",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 7,
    name: "Natural Skincare Kit",
    description: "Organic face wash, moisturizer, and serum set",
    price: 79.99,
    category: "Beauty",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  },
  {
    id: 8,
    name: "Portable Bluetooth Speaker",
    description: "Waterproof speaker with 360° sound and 12hr battery",
    price: 69.99,
    category: "Electronics",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
    inStock: true
  }
];

// Slider images
const sliderImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    title: "Summer Sale",
    subtitle: "Up to 50% off on selected items"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    title: "New Arrivals",
    subtitle: "Discover the latest trends"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    title: "Free Shipping",
    subtitle: "On all orders over $100"
  }
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [categories, setCategories] = useState(["All", "Electronics", "Fashion", "Accessories", "Home", "Beauty"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [editingProduct, setEditingProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Filter and sort products when category or sort option changes
  useEffect(() => {
    let result = [...products];
    
    // Apply category filter
    if (selectedCategory !== "All") {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    // Apply sorting
    if (sortOption === "price-low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    setFilteredProducts(result);
  }, [products, selectedCategory, sortOption]);

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle product deletion
  const handleDeleteProduct = (id) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
  };

  // Handle product editing
  const handleEditProduct = (product) => {
    setEditingProduct({...product});
  };

  // Handle save edited product
  const handleSaveEdit = () => {
    if (!editingProduct) return;
    
    const updatedProducts = products.map(product => 
      product.id === editingProduct.id ? editingProduct : product
    );
    
    setProducts(updatedProducts);
    setEditingProduct(null);
  };

  // Handle cancel editing
  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  // Handle adding new product
  const handleAddProduct = () => {
    const newProduct = {
      id: products.length + 1,
      name: "New Product",
      description: "Product description",
      price: 99.99,
      category: "Electronics",
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      inStock: true
    };
    
    setProducts([...products, newProduct]);
  };

  // Handle add to cart
  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  // Handle category filter change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  // Handle sort option change
  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h1>ShopEasy</h1>
            <span className="logo-subtitle">Premium E-commerce</span>
          </div>
          
          <div className="nav-links">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#products" className="nav-link">Products</a>
            <a href="#categories" className="nav-link">Categories</a>
            <a href="#deals" className="nav-link">Deals</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          
          <div className="nav-actions">
            <div className="cart-icon" onClick={handleAddToCart}>
              <span className="cart-count">{cartCount}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
          </div>
        </div>
      </nav>

      {/* Slider */}
      <div className="slider">
        {sliderImages.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.url})` }}
          >
            <div className="slide-content">
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <button className="shop-now-btn">Shop Now</button>
            </div>
          </div>
        ))}
        
        <div className="slider-dots">
          {sliderImages.map((_, index) => (
            <button 
              key={index} 
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Controls Section */}
          <div className="controls-section">
            <div className="filter-controls">
              <h3>Filter by Category</h3>
              <div className="category-buttons">
                {categories.map(category => (
                  <button 
                    key={category}
                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="sort-controls">
              <label htmlFor="sort">Sort by:</label>
              <select id="sort" value={sortOption} onChange={handleSortChange}>
                <option value="default">Default</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
              </select>
            </div>
            
            <div className="product-management">
              <button className="add-product-btn" onClick={handleAddProduct}>
                + Add New Product
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {!product.inStock && <div className="out-of-stock">Out of Stock</div>}
                  <div className="product-actions">
                    <button className="action-btn edit" onClick={() => handleEditProduct(product)}>
                      Edit
                    </button>
                    <button className="action-btn delete" onClick={() => handleDeleteProduct(product.id)}>
                      Delete
                    </button>
                  </div>
                </div>
                
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                        ★
                      </span>
                    ))}
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  
                  <div className="product-footer">
                    <div className="product-price">${product.price.toFixed(2)}</div>
                    <button 
                      className="add-to-cart-btn"
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Edit Product Modal */}
          {editingProduct && (
            <div className="modal-overlay">
              <div className="edit-modal">
                <h2>Edit Product</h2>
                <div className="edit-form">
                  <div className="form-group">
                    <label>Product Name</label>
                    <input 
                      type="text" 
                      value={editingProduct.name} 
                      onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea 
                      value={editingProduct.description} 
                      onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Price ($)</label>
                    <input 
                      type="number" 
                      value={editingProduct.price} 
                      onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select 
                      value={editingProduct.category} 
                      onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                    >
                      <option value="Electronics">Electronics</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Home">Home</option>
                      <option value="Beauty">Beauty</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Rating</label>
                    <input 
                      type="number" 
                      min="0" 
                      max="5" 
                      step="0.1" 
                      value={editingProduct.rating} 
                      onChange={(e) => setEditingProduct({...editingProduct, rating: parseFloat(e.target.value)})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Image URL</label>
                    <input 
                      type="text" 
                      value={editingProduct.image} 
                      onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                    />
                  </div>
                  <div className="form-group checkbox">
                    <input 
                      type="checkbox" 
                      id="inStock" 
                      checked={editingProduct.inStock} 
                      onChange={(e) => setEditingProduct({...editingProduct, inStock: e.target.checked})}
                    />
                    <label htmlFor="inStock">In Stock</label>
                  </div>
                  
                  <div className="modal-actions">
                    <button className="save-btn" onClick={handleSaveEdit}>Save Changes</button>
                    <button className="cancel-btn" onClick={handleCancelEdit}>Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>ShopEasy</h3>
            <p>Your one-stop destination for premium products at affordable prices.</p>
            <div className="social-icons">
              <a href="#facebook" className="social-icon">FB</a>
              <a href="#twitter" className="social-icon">TW</a>
              <a href="#instagram" className="social-icon">IG</a>
              <a href="#pinterest" className="social-icon">PT</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#deals">Today's Deals</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#shipping">Shipping Policy</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers and updates</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ShopEasy E-commerce. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;