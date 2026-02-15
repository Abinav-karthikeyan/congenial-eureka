import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, RefreshCcw, Package, Tag, ArrowRight } from 'lucide-react'

function App() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [lastSync, setLastSync] = useState('')

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products')
            const data = await response.json()
            setProducts(data)
            setLastSync(new Date().toLocaleTimeString())
            setLoading(false)
        } catch (error) {
            console.error('Error fetching products:', error)
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProducts()
        // Poll for changes every 30 seconds to show the 'cron' updates
        const interval = setInterval(fetchProducts, 30000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="container">
            <header>
                <div>
                    <h1 className="logo">MINISHOP</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>The Future of Marketplace</p>
                </div>
                <div className="sync-badge">
                    <div className="dot"></div>
                    <span>Syncing via Background Worker</span>
                    <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Last: {lastSync}</span>
                </div>
            </header>

            <main>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '5rem' }}>
                        <RefreshCcw className="animate-spin" size={48} color="var(--primary)" />
                        <p style={{ marginTop: '1rem' }}>Initializing Catalog...</p>
                    </div>
                ) : (
                    <div className="product-grid">
                        <AnimatePresence>
                            {products.map((product) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="product-card"
                                >
                                    <div className="product-image-container">
                                        <img src={product.image} alt={product.name} className="product-image" />
                                        <div style={{
                                            position: 'absolute',
                                            top: '1rem',
                                            right: '1rem',
                                            background: 'rgba(0,0,0,0.6)',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '0.5rem',
                                            backdropFilter: 'blur(4px)',
                                            fontSize: '0.8rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem'
                                        }}>
                                            <Package size={14} /> {product.stock} units
                                        </div>
                                    </div>
                                    <div className="product-info">
                                        <p className="category">{product.category}</p>
                                        <h3 className="product-name">{product.name}</h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem', height: '2.5rem', overflow: 'hidden' }}>
                                            {product.description}
                                        </p>
                                        <div className="product-footer">
                                            <span className="product-price">${product.price.toFixed(2)}</span>
                                            <button className="buy-btn">
                                                Get It <ArrowRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>

            <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', paddingBottom: '2rem' }}>
                <p>&copy; 2024 MiniShop AI. All rights reserved. Powered by automated sync workers.</p>
            </footer>
        </div>
    )
}

export default App
