const express = require('express');
const cors = require('cors');
const app = express();
require("dotenv").config();
app.use(cors());
app.use(express.json());

const allAdhkar = require('./data/azkar.json');

const filterByCategory = (category) => {
    return allAdhkar.filter(item => item.category === category);
};

app.get("/", (req, res) => {
    // Get unique categories
    const categories = [...new Set(allAdhkar.map(item => item.category))];
    
    // Encode category names for URLs
    const categoryLinks = categories.map(category => ({
        name: category,
        url: `http://localhost:4000/api/adhkar/category/${encodeURIComponent(category)}`,
        apiUrl: `/api/adhkar/category/${encodeURIComponent(category)}`
    }));
    
    // Check if client accepts HTML
    const acceptHeader = req.headers.accept || '';
    
    if (acceptHeader.includes('text/html')) {
        // Return HTML response for browser access
        const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Adhkar API Documentation</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
                }
                
                body {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                }
                
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    padding: 40px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    backdrop-filter: blur(10px);
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 40px;
                    padding-bottom: 30px;
                    border-bottom: 2px solid #667eea33;
                }
                
                .logo {
                    font-size: 3em;
                    color: #667eea;
                    margin-bottom: 10px;
                }
                
                h1 {
                    color: #333;
                    font-size: 2.5em;
                    margin-bottom: 10px;
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                
                .tagline {
                    color: #666;
                    font-size: 1.2em;
                    margin-bottom: 20px;
                }
                
                .stats {
                    display: flex;
                    gap: 20px;
                    justify-content: center;
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }
                
                .stat-card {
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    color: white;
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    min-width: 200px;
                    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
                    transition: transform 0.3s ease;
                }
                
                .stat-card:hover {
                    transform: translateY(-5px);
                }
                
                .stat-number {
                    font-size: 2.5em;
                    font-weight: bold;
                    margin-bottom: 5px;
                }
                
                .stat-label {
                    font-size: 0.9em;
                    opacity: 0.9;
                }
                
                .section {
                    margin-bottom: 40px;
                    background: white;
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }
                
                .section-title {
                    color: #667eea;
                    font-size: 1.8em;
                    margin-bottom: 20px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .section-title i {
                    font-size: 1.5em;
                }
                
                .endpoints-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }
                
                .endpoint-card {
                    background: #f8f9fa;
                    border-left: 5px solid #667eea;
                    padding: 20px;
                    border-radius: 10px;
                    transition: all 0.3s ease;
                }
                
                .endpoint-card:hover {
                    background: #667eea11;
                    transform: translateX(5px);
                }
                
                .method {
                    display: inline-block;
                    padding: 5px 15px;
                    background: #667eea;
                    color: white;
                    border-radius: 20px;
                    font-weight: bold;
                    font-size: 0.9em;
                    margin-bottom: 10px;
                }
                
                .url {
                    font-family: monospace;
                    background: #f1f3f9;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 10px 0;
                    word-break: break-all;
                    border: 1px solid #e1e5eb;
                }
                
                .url a {
                    color: #667eea;
                    text-decoration: none;
                }
                
                .url a:hover {
                    text-decoration: underline;
                }
                
                .description {
                    color: #666;
                    font-size: 0.95em;
                    line-height: 1.5;
                }
                
                .categories-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                    gap: 15px;
                }
                
                .category-card {
                    background: white;
                    border: 2px solid #e1e5eb;
                    padding: 15px;
                    border-radius: 10px;
                    transition: all 0.3s ease;
                }
                
                .category-card:hover {
                    border-color: #667eea;
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
                    transform: translateY(-3px);
                }
                
                .category-name {
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                    display: block;
                }
                
                .category-link {
                    display: inline-block;
                    padding: 8px 15px;
                    background: #667eea;
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                    font-size: 0.9em;
                    transition: background 0.3s ease;
                }
                
                .category-link:hover {
                    background: #764ba2;
                }
                
                .api-info {
                    background: linear-gradient(135deg, #4c51bf, #667eea);
                    color: white;
                    padding: 25px;
                    border-radius: 15px;
                    margin-top: 30px;
                }
                
                .footer {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #e1e5eb;
                    color: #666;
                }
                
                @media (max-width: 768px) {
                    .container {
                        padding: 20px;
                    }
                    
                    .stats {
                        flex-direction: column;
                        align-items: center;
                    }
                    
                    .stat-card {
                        width: 100%;
                    }
                    
                    .endpoints-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <div class="logo">📿</div>
                    <h1>Adhkar API</h1>
                    <div class="tagline">Islamic Remembrances & Duas Collection API</div>
                </div>
                
                <div class="stats">
                    <div class="stat-card">
                        <div class="stat-number">${allAdhkar.length}</div>
                        <div class="stat-label">Total Adhkar</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${categories.length}</div>
                        <div class="stat-label">Categories</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">24/7</div>
                        <div class="stat-label">Availability</div>
                    </div>
                </div>
                
                <div class="section">
                    <div class="section-title">
                        <i class="fas fa-rocket"></i>
                        <span>Quick Start Endpoints</span>
                    </div>
                    <div class="endpoints-grid">
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/all" target="_blank">/api/adhkar/all</a>
                            </div>
                            <div class="description">Get all adhkar records</div>
                        </div>
                        
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/morning" target="_blank">/api/adhkar/morning</a>
                            </div>
                            <div class="description">Morning Adhkar (أذكار الصباح)</div>
                        </div>
                        
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/evening" target="_blank">/api/adhkar/evening</a>
                            </div>
                            <div class="description">Evening Adhkar (أذكار المساء)</div>
                        </div>
                        
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/sleep" target="_blank">/api/adhkar/sleep</a>
                            </div>
                            <div class="description">Sleep Adhkar (أذكار النوم)</div>
                        </div>
                        
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/categories" target="_blank">/api/adhkar/categories</a>
                            </div>
                            <div class="description">List all categories</div>
                        </div>
                        
                        <div class="endpoint-card">
                            <div class="method">GET</div>
                            <div class="url">
                                <a href="/api/adhkar/search?q=الشيطان" target="_blank">/api/adhkar/search?q={query}</a>
                            </div>
                            <div class="description">Search adhkar by text</div>
                        </div>
                    </div>
                </div>
                
                <div class="section">
                    <div class="section-title">
                        <i class="fas fa-folder"></i>
                        <span>All Categories</span>
                    </div>
                    <div class="categories-grid">
                        ${categoryLinks.map(category => `
                            <div class="category-card">
                                <span class="category-name">${category.name}</span>
                                <a href="${category.apiUrl}" class="category-link" target="_blank">
                                    <i class="fas fa-external-link-alt"></i> View API
                                </a>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="api-info">
                    <h3 style="color: white; margin-bottom: 15px;">
                        <i class="fas fa-code"></i> API Usage Example
                    </h3>
                    <pre style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; overflow-x: auto; color: white;">
fetch('/api/adhkar/morning')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });</pre>
                    <p style="margin-top: 15px; opacity: 0.9;">
                        All responses are in JSON format. Use the links above to explore the API.
                    </p>
                </div>
                
                <div class="footer">
                    <p>Made with ❤️ for the Muslim Ummah</p>
                    <p style="font-size: 0.9em; margin-top: 5px;">
                        Base URL: http://localhost:4000 | ${new Date().toLocaleDateString()}
                    </p>
                </div>
            </div>
            
            <script>
                // Make all API links open in new tab by default
                document.addEventListener('DOMContentLoaded', function() {
                    document.querySelectorAll('a[href^="/api"]').forEach(link => {
                        link.target = '_blank';
                    });
                });
            </script>
        </body>
        </html>
        `;
        
        res.setHeader('Content-Type', 'text/html');
        res.send(html);
    } else {
        // Return JSON response for API clients
        res.json({
            success: true,
            message: "Adhkar API Server is running",
            documentation: "Visit this endpoint in a browser for complete documentation",
            baseUrl: "http://localhost:4000",
            endpoints: {
                getAll: { 
                    method: "GET", 
                    path: "/api/adhkar/all",
                    description: "Get all adhkar records"
                },
                getMorning: { 
                    method: "GET", 
                    path: "/api/adhkar/morning",
                    description: "Morning Adhkar (أذكار الصباح)"
                },
                getEvening: { 
                    method: "GET", 
                    path: "/api/adhkar/evening",
                    description: "Evening Adhkar (أذكار المساء)"
                },
                getSleep: { 
                    method: "GET", 
                    path: "/api/adhkar/sleep",
                    description: "Sleep Adhkar (أذكار النوم)"
                },
                getCategories: { 
                    method: "GET", 
                    path: "/api/adhkar/categories",
                    description: "List all categories"
                },
                search: { 
                    method: "GET", 
                    path: "/api/adhkar/search?q={query}",
                    description: "Search adhkar by text"
                },
                byCategory: { 
                    method: "GET", 
                    path: "/api/adhkar/category/{categoryName}",
                    description: "Get adhkar by category name"
                }
            },
            statistics: {
                totalAdhkar: allAdhkar.length,
                totalCategories: categories.length,
                categories: categoryLinks.map(cat => ({
                    name: cat.name,
                    apiUrl: cat.apiUrl
                }))
            },
            sampleRequests: {
                curl: "curl http://localhost:4000/api/adhkar/morning",
                javascript: "fetch('http://localhost:4000/api/adhkar/morning').then(r => r.json())",
                python: "import requests; requests.get('http://localhost:4000/api/adhkar/morning').json()"
            }
        });
    }
});

// 1. Morning Adhkar
app.get('/api/adhkar/morning', (req, res) => {
    const morningAdhkar = filterByCategory('أذكار الصباح');
    res.json({
        success: true,
        count: morningAdhkar.length,
        data: morningAdhkar
    });
});

// 2. Evening Adhkar
app.get('/api/adhkar/evening', (req, res) => {
    const eveningAdhkar = filterByCategory('أذكار المساء');
    res.json({
        success: true,
        count: eveningAdhkar.length,
        data: eveningAdhkar
    });
});

// 3. Sleep Adhkar
app.get('/api/adhkar/sleep', (req, res) => {
    const sleepAdhkar = filterByCategory('أذكار النوم');
    res.json({
        success: true,
        count: sleepAdhkar.length,
        data: sleepAdhkar
    });
});

// 4. Ruqyah (Islamic Healing)
app.get('/api/adhkar/ruqyah', (req, res) => {
    const ruqyahAdhkar = filterByCategory('الرُّقية الشرعية من القرآن الكريم')
        .concat(filterByCategory('الرُّقية الشرعية من السنة النبوية'));
    res.json({
        success: true,
        count: ruqyahAdhkar.length,
        data: ruqyahAdhkar
    });
});

// 5. Get all adhkar
app.get('/api/adhkar/all', (req, res) => {
    res.json({
        success: true,
        count: allAdhkar.length,
        data: allAdhkar
    });
});

// 6. Search adhkar
app.get('/api/adhkar/search', (req, res) => {
    const query = req.query.q?.toLowerCase() || '';
    
    const results = allAdhkar.filter(item => 
        item.zekr.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
    
    res.json({
        success: true,
        query,
        count: results.length,
        data: results
    });
});

// 7. Get by category name
app.get('/api/adhkar/category/:categoryName', (req, res) => {
    const categoryName = decodeURIComponent(req.params.categoryName);
    const categoryAdhkar = filterByCategory(categoryName);
    
    if (categoryAdhkar.length === 0) {
        return res.status(404).json({
            success: false,
            message: 'Category not found'
        });
    }
    
    res.json({
        success: true,
        category: categoryName,
        count: categoryAdhkar.length,
        data: categoryAdhkar
    });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});