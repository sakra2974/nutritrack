# NutriTrack – Food & Nutrition Analyzer

## 1. Project Overview

NutriTrack is a web-based food and nutrition analyzer that helps users explore and compare the nutritional information of various foods.

The project uses the Korean Standard Food Composition Database to provide food information and nutritional insights through an interactive website.

## 2. Main Features

- **Home Dashboard:** Provides an overview of the food nutrition dataset.
- **Food Search:** Allows users to search for foods and explore their nutritional information.
- **Food Comparison:** Enables users to compare the nutritional values of two selected foods.
- **Data Analysis:** Displays data analysis results through visualizations, including calorie analysis, macronutrient analysis, category comparison, and nutrient correlation.

## 3. Technologies Used

- React
- Vite
- JavaScript
- CSS
- Python
- Pandas
- Matplotlib

## 4. Dataset

The project uses the Korean Standard Food Composition Database.

- Original dataset: 50,000 records
- Records with a 100g reference amount: 40,805
- Processed dataset: 40,805 records
- Nutritional information includes calories, protein, carbohydrates, fat, sugar, sodium, and other nutrients.

Records with a 100g reference amount were selected for consistent nutritional comparisons. Missing values were preserved rather than automatically replaced with zero.

## 5. Project Structure

```text
nutritrack/
├── analysis/
├── data/
│   ├── raw/
│   └── processed/
├── public/
│   └── analysis/
├── src/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 6. How to Run Locally

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/sakra2974/nutritrack.git
cd nutritrack
npm install
npm run dev
```

Open the local URL shown in the terminal to use the website.

## 7. Deployment

The website is deployed using Vercel.

**Live Website:** https://nutritrack-sigma-lake.vercel.app/

**GitHub Repository:** https://github.com/sakra2974/nutritrack
