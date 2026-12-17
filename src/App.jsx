
import { useEffect, useMemo, useState } from 'react'
import Papa from 'papaparse'
import './App.css'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'search', label: 'Food Search', icon: '⌕' },
  { id: 'comparison', label: 'Comparison', icon: '⇄' },
  { id: 'analysis', label: 'Data Analysis', icon: '▥' },
]

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedFood, setSelectedFood] = useState(null)
  const [compareSearchA, setCompareSearchA] = useState('')
const [compareSearchB, setCompareSearchB] = useState('')

const [compareFoodA, setCompareFoodA] = useState(null)
const [compareFoodB, setCompareFoodB] = useState(null)

  useEffect(() => {
    Papa.parse('/nutritrack_food_nutrition_100g.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setFoods(results.data)
        setLoading(false)
      },
      error: () => {
        setError('Could not load the food database.')
        setLoading(false)
      },
    })
  }, [])

  const pageTitles = {
    dashboard: 'Dashboard',
    search: 'Food Search',
    comparison: 'Food Comparison',
    analysis: 'Data Analysis',
  }

  const filteredFoods = useMemo(() => {
    return foods
      .filter((food) => {
        const matchesName = (food.food_name || '')
          .toLowerCase()
          .includes(searchTerm.toLowerCase())

        const matchesCategory =
          category === 'All' || food.food_category === category

        return matchesName && matchesCategory
      })
      .slice(0, 100)
  }, [foods, searchTerm, category])

  const categories = [
    'All',
    ...new Set(foods.map((food) => food.food_category).filter(Boolean)),
  ]
  const getFoodSuggestions = (term) => {
  if (!term.trim()) return []

  return foods
    .filter((food) =>
      (food.food_name || '')
        .toLowerCase()
        .includes(term.toLowerCase())
    )
    .slice(0, 8)
}

  const formatValue = (value, unit = '') => {
    if (value === undefined || value === null || value.trim() === '') {
      return 'N/A'
    }

    const number = Number(value)
    return Number.isNaN(number) ? 'N/A' : `${number.toLocaleString()}${unit}`
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div>
            <h2>NutriTrack</h2>
            <span>FOOD & NUTRITION</span>
          </div>
        </div>

        <div className="menu-label">MENU</div>

        <nav className="navigation">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon">✦</span>
            <p>Explore your food data and understand nutrition better.</p>
          </div>
          <span className="version">NutriTrack · Version 1.0</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">NUTRITRACK /</span>
            <span className="current-page"> {pageTitles[activePage]}</span>
          </div>
          <div className="profile">
            <div className="profile-icon">N</div>
            <span>Nutrition Explorer</span>
          </div>
        </header>

        <section className="page-content">
          {activePage === 'dashboard' && (
            <>
              <div className="welcome">
                <div>
                  <span className="eyebrow">YOUR NUTRITION OVERVIEW</span>
                  <h1>Explore your food data.</h1>
                  <p>
                    Discover nutritional information and explore insights
                    from our food database.
                  </p>
                </div>
                <div className="welcome-icon">🥑</div>
              </div>

              <div className="section-heading">
                <div>
                  <h2>Dataset Overview</h2>
                  <p>A quick look at the NutriTrack database.</p>
                </div>
                <span className="data-tag">100g reference</span>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>Total Food Records</span>
                    <span className="stat-icon green">▤</span>
                  </div>
                  <h3>{loading ? '...' : foods.length.toLocaleString()}</h3>
                  <p>Available food records</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Food Categories</span>
                    <span className="stat-icon orange">◈</span>
                  </div>
                  <h3>{loading ? '...' : categories.length - 1}</h3>
                  <p>Food categories</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Nutrition Metrics</span>
                    <span className="stat-icon purple">⌁</span>
                  </div>
                  <h3>13</h3>
                  <p>Selected nutrition fields</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Analysis Reports</span>
                    <span className="stat-icon blue">▥</span>
                  </div>
                  <h3>04</h3>
                  <p>Completed analysis topics</p>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="panel category-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Explore Categories</h2>
                      <p>Browse the food database by category.</p>
                    </div>
                    <span className="panel-symbol">◫</span>
                  </div>

                  <button
                    className="category-card prepared"
                    onClick={() => {
                      setCategory('음식')
                      setActivePage('search')
                    }}
                  >
                    <span className="category-emoji">🍲</span>
                    <span>
                      <strong>Prepared Foods</strong>
                      <small>Explore food and meal records</small>
                    </span>
                    <span className="arrow">→</span>
                  </button>

                  <button
                    className="category-card processed"
                    onClick={() => {
                      setCategory('가공식품')
                      setActivePage('search')
                    }}
                  >
                    <span className="category-emoji">🥫</span>
                    <span>
                      <strong>Processed Foods</strong>
                      <small>Explore processed food records</small>
                    </span>
                    <span className="arrow">→</span>
                  </button>
                </div>

                <div className="panel insights-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Key Insights</h2>
                      <p>Highlights from our data analysis.</p>
                    </div>
                    <span className="panel-symbol">✦</span>
                  </div>

                  <div className="insight-item">
                    <span className="insight-number">01</span>
                    <div>
                      <strong>Calorie Analysis</strong>
                      <p>Processed foods showed higher average calories.</p>
                    </div>
                  </div>

                  <div className="insight-item">
                    <span className="insight-number">02</span>
                    <div>
                      <strong>Macronutrients</strong>
                      <p>Carbohydrates had the highest average content.</p>
                    </div>
                  </div>

                  <div className="insight-item">
                    <span className="insight-number">03</span>
                    <div>
                      <strong>Nutrient Correlation</strong>
                      <p>Fat had the strongest correlation with calories.</p>
                    </div>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage('analysis')}
                  >
                    View all analysis <span>→</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {activePage === 'search' && (
            <div className="search-page">
              <div className="section-heading">
                <div>
                  <h2>Food Search</h2>
                  <p>Search and explore nutritional information per 100g.</p>
                </div>
                <span className="data-tag">
                  {loading ? 'Loading...' : `${foods.length.toLocaleString()} foods`}
                </span>
              </div>

              <div className="search-controls">
                <input
                  type="text"
                  placeholder="Search food by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="food-search-input"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="category-select"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item === 'All'
                        ? 'All Categories'
                        : item === '음식'
                        ? 'Prepared Foods'
                        : 'Processed Foods'}
                    </option>
                  ))}
                </select>
              </div>

              {loading && <p>Loading food database...</p>}
              {error && <p className="error-message">{error}</p>}

              {!loading && !error && (
                <>
                  <p className="result-count">
                    Showing {filteredFoods.length} results (maximum 100)
                  </p>

                  <div className="food-list">
                    {filteredFoods.map((food, index) => (
                      <div
  className="food-card"
  key={food.food_code || index}
  onClick={() => setSelectedFood(food)}
>
                        <div className="food-card-header">
                          <div>
                            <h3>{food.food_name}</h3>
                            <span className="food-category">
                              {food.food_category === '음식'
                                ? 'Prepared Foods'
                                : food.food_category === '가공식품'
                                ? 'Processed Foods'
                                : food.food_category}
                            </span>
                          </div>
                          <span className="food-calories">
                            {formatValue(food.energy_kcal)}
                            <small> kcal</small>
                          </span>
                        </div>

                        <div className="nutrition-grid">
                          <div>
                            <strong>{formatValue(food.protein_g, ' g')}</strong>
                            <small>Protein</small>
                          </div>
                          <div>
                            <strong>{formatValue(food.carbohydrates_g, ' g')}</strong>
                            <small>Carbs</small>
                          </div>
                          <div>
                            <strong>{formatValue(food.fat_g, ' g')}</strong>
                            <small>Fat</small>
                          </div>
                          <div>
                            <strong>{formatValue(food.sugars_g, ' g')}</strong>
                            <small>Sugars</small>
                          </div>
                        </div>
                      </div>
                    ))}

                    {filteredFoods.length === 0 && (
                      <div className="empty-results">
                        No matching foods found. Try another search.
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          
{activePage === 'comparison' && (
  <div className="comparison-page">
    <div className="section-heading">
      <div>
        <h2>Food Comparison</h2>
        <p>Compare nutritional values of two foods.</p>
      </div>
      <span className="data-tag">Per 100g</span>
    </div>

    <div className="comparison-selectors">
      <div className="comparison-selector">
        <label>FOOD A</label>
        <input
          placeholder="Search first food..."
          value={compareSearchA}
          onChange={(e) => {
            setCompareSearchA(e.target.value)
            setCompareFoodA(null)
          }}
        />

        {compareSearchA && !compareFoodA && (
          <div className="suggestion-list">
            {getFoodSuggestions(compareSearchA).map((food, index) => (
              <button
                key={food.food_code || index}
                onClick={() => {
                  setCompareFoodA(food)
                  setCompareSearchA(food.food_name)
                }}
              >
                {food.food_name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="comparison-vs">VS</div>

      <div className="comparison-selector">
        <label>FOOD B</label>
        <input
          placeholder="Search second food..."
          value={compareSearchB}
          onChange={(e) => {
            setCompareSearchB(e.target.value)
            setCompareFoodB(null)
          }}
        />

        {compareSearchB && !compareFoodB && (
          <div className="suggestion-list">
            {getFoodSuggestions(compareSearchB).map((food, index) => (
              <button
                key={food.food_code || index}
                onClick={() => {
                  setCompareFoodB(food)
                  setCompareSearchB(food.food_name)
                }}
              >
                {food.food_name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>

    {compareFoodA && compareFoodB && (
      <div className="panel comparison-panel">
        <h2>Nutritional Comparison</h2>
        <p>Values per 100g</p>

        {[
          ['Calories', 'energy_kcal', 'kcal'],
          ['Protein', 'protein_g', 'g'],
          ['Carbohydrates', 'carbohydrates_g', 'g'],
          ['Fat', 'fat_g', 'g'],
          ['Sugars', 'sugars_g', 'g'],
          ['Dietary Fiber', 'dietary_fiber_g', 'g'],
          ['Sodium', 'sodium_mg', 'mg'],
        ].map(([label, key, unit]) => {
          const a = compareFoodA[key]
          const b = compareFoodB[key]
        

          const validA = a !== '' && a != null && Number.isFinite(Number(a))
          const validB = b !== '' && b != null && Number.isFinite(Number(b))

          const numberA = validA ? Number(a) : 0
          const numberB = validB ? Number(b) : 0
          const max = Math.max(numberA, numberB, 1)

          return (
            <div className="comparison-metric" key={key}>
              <div className="metric-heading">
                <strong>{label}</strong>
                <div>
                  <span>{validA ? `${numberA} ${unit}` : 'N/A'}</span>
                  <span>{validB ? `${numberB} ${unit}` : 'N/A'}</span>
                </div>
              </div>

              <div className="comparison-bars">
                <div className="comparison-bar-track">
                  <div
                    className="comparison-bar-fill bar-a"
                    style={{ width: `${validA ? numberA / max * 100 : 0}%` }}
                  />
                </div>
                <div className="comparison-bar-track">
                  <div
                    className="comparison-bar-fill bar-b"
                    style={{ width: `${validB ? numberB / max * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    )}

    {!compareFoodA || !compareFoodB ? (
      <div className="comparison-empty">
        <span>⇄</span>
        <h3>Select Two Foods</h3>
        <p>Choose two foods to compare their nutritional values.</p>
      </div>
    ) : null}
  </div>
)}


{activePage === 'analysis' && (
  <div className="analysis-page">
    <div className="section-heading">
      <div>
        <h2>Data Analysis</h2>
        <p>Explore insights from 40,805 food nutrition records.</p>
      </div>
      <span className="data-tag">Per 100g</span>
    </div>

    <div className="analysis-grid">
      <div className="analysis-card">
        <h3>Calorie Analysis</h3>
        <p>Average calories by food category.</p>
        <img
          src="/analysis/calorie_analysis.png"
          alt="Average calorie analysis"
        />
      </div>

      <div className="analysis-card">
        <h3>Macronutrient Analysis</h3>
        <p>Average protein, carbohydrates, and fat.</p>
        <img
          src="/analysis/macronutrient_analysis.png"
          alt="Macronutrient analysis"
        />
      </div>

      <div className="analysis-card">
        <h3>Category Comparison</h3>
        <p>Nutrition differences between food categories.</p>
        <img
          src="/analysis/category_comparison.png"
          alt="Food category comparison"
        />
      </div>

      <div className="analysis-card">
        <h3>Nutrient Correlation</h3>
        <p>Relationships between calories and macronutrients.</p>
        <img
          src="/analysis/nutrient_correlation.png"
          alt="Nutrient correlation matrix"
        />
      </div>
    </div>

    <div className="analysis-note">
      <strong>Data Note</strong>
      <p>
        All analysis is based on food records with a 100g reference amount.
        Missing nutritional values are excluded from the relevant calculations.
      </p>
    </div>
  </div>
)}



          {selectedFood && (
            <div
              className="modal-overlay"
              onClick={() => setSelectedFood(null)}
            >
              <div
                className="food-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedFood(null)}
                >
                  ×
                </button>

                <span className="eyebrow">NUTRITION DETAILS · PER 100g</span>

                <h2>{selectedFood.food_name}</h2>

                <span className="food-category">
                  {selectedFood.food_category === '음식'
                    ? 'Prepared Foods'
                    : selectedFood.food_category === '가공식품'
                    ? 'Processed Foods'
                    : selectedFood.food_category}
                </span>

                <div className="modal-calories">
                  <span>Energy</span>
                  <strong>
                    {formatValue(selectedFood.energy_kcal)}
                    <small> kcal</small>
                  </strong>
                </div>

                <h3 className="modal-section-title">
                  Macronutrients
                </h3>

                <div className="detail-grid">
                  <div>
                    <span>Protein</span>
                    <strong>{formatValue(selectedFood.protein_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Carbohydrates</span>
                    <strong>{formatValue(selectedFood.carbohydrates_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Fat</span>
                    <strong>{formatValue(selectedFood.fat_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Sugars</span>
                    <strong>{formatValue(selectedFood.sugars_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Dietary Fiber</span>
                    <strong>{formatValue(selectedFood.dietary_fiber_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Saturated Fat</span>
                    <strong>{formatValue(selectedFood.saturated_fat_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Trans Fat</span>
                    <strong>{formatValue(selectedFood.trans_fat_g, ' g')}</strong>
                  </div>
                  <div>
                    <span>Cholesterol</span>
                    <strong>{formatValue(selectedFood.cholesterol_mg, ' mg')}</strong>
                  </div>
                </div>

                <h3 className="modal-section-title">
                  Minerals & Vitamins
                </h3>

                <div className="detail-grid">
                  <div>
                    <span>Sodium</span>
                    <strong>{formatValue(selectedFood.sodium_mg, ' mg')}</strong>
                  </div>
                  <div>
                    <span>Calcium</span>
                    <strong>{formatValue(selectedFood.calcium_mg, ' mg')}</strong>
                  </div>
                  <div>
                    <span>Iron</span>
                    <strong>{formatValue(selectedFood.iron_mg, ' mg')}</strong>
                  </div>
                  <div>
                    <span>Potassium</span>
                    <strong>{formatValue(selectedFood.potassium_mg, ' mg')}</strong>
                  </div>
                  <div>
                    <span>Vitamin C</span>
                    <strong>{formatValue(selectedFood.vitamin_c_mg, ' mg')}</strong>
                  </div>
                </div>

                <p className="modal-note">
                  Nutritional values are based on the original dataset.
                  N/A indicates unavailable information.
                </p>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  )
}

export default App
