
from pathlib import Path

import pandas as pd
import matplotlib.pyplot as plt

# 1. Load dataset
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "data" / "processed" / "nutritrack_food_nutrition_100g.csv"

OUTPUT_DIR = BASE_DIR / "analysis" / "results"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

df = pd.read_csv(DATA_PATH)

print("=== NutriTrack Data Analysis ===")
print("Dataset size:", df.shape)
print("\nMissing values:")
print(df.isnull().sum())

# English category labels for charts
category_names = {
    "음식": "Prepared Foods",
    "가공식품": "Processed Foods"
}
df["category_english"] = df["food_category"].map(category_names).fillna(df["food_category"])

# 2. Calorie Analysis
calorie_avg = df.groupby("category_english")["energy_kcal"].mean()

print("\n=== Average Calories by Category ===")
print(calorie_avg)

calorie_avg.plot(kind="bar", title="Average Calories by Food Category")
plt.ylabel("Calories (kcal per 100g)")
plt.xlabel("Food Category")
plt.xticks(rotation=0)
plt.tight_layout()
plt.savefig(OUTPUT_DIR / "calorie_analysis.png")
plt.close()

# 3. Macronutrient Analysis
macro_columns = ["protein_g", "carbohydrates_g", "fat_g"]

macro_data = df.dropna(subset=macro_columns)
macro_avg = macro_data[macro_columns].mean()

print("\n=== Average Macronutrients ===")
print("Records used:", len(macro_data))
print(macro_avg)

macro_avg.plot(kind="bar", title="Average Macronutrients")
plt.ylabel("Grams per 100g")
plt.xlabel("Nutrient")
plt.xticks(rotation=0)
plt.tight_layout()
plt.savefig(OUTPUT_DIR / "macronutrient_analysis.png")
plt.close()

# 4. Food Category Comparison
category_comparison = df.groupby("category_english")[
    ["energy_kcal", "protein_g", "carbohydrates_g", "fat_g"]
].mean()

print("\n=== Food Category Comparison ===")
print(category_comparison)

category_comparison.plot(kind="bar", title="Nutritional Comparison by Category")
plt.ylabel("Average amount per 100g")
plt.xticks(rotation=0)
plt.tight_layout()
plt.savefig(OUTPUT_DIR / "category_comparison.png")
plt.close()

# 5. Nutrient Correlation Analysis
correlation_data = df[macro_columns + ["energy_kcal"]].corr()

print("\n=== Nutrient Correlation ===")
print(correlation_data)

plt.figure(figsize=(7, 5))
plt.imshow(correlation_data, cmap="coolwarm", vmin=-1, vmax=1)
plt.colorbar(label="Correlation")
plt.xticks(range(len(correlation_data.columns)), correlation_data.columns, rotation=45)
plt.yticks(range(len(correlation_data.columns)), correlation_data.columns)

for i in range(len(correlation_data.columns)):
    for j in range(len(correlation_data.columns)):
        plt.text(j, i, f"{correlation_data.iloc[i, j]:.2f}",
                 ha="center", va="center")

plt.title("Nutrient Correlation Matrix")
plt.tight_layout()
plt.savefig(OUTPUT_DIR / "nutrient_correlation.png")
plt.close()

# 6. Save analysis results
category_comparison.to_csv(OUTPUT_DIR / "category_comparison.csv")

print("\nAnalysis completed!")
print("Results saved in:", OUTPUT_DIR)
