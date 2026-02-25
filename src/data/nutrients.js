export const NUTRIENTS_DB = [
    { name: 'Chicken Breast', protein: 31, iron: 1.0, calcium: 15, calories: 165, unit: '100g' },
    { name: 'Salmon', protein: 20, iron: 0.3, calcium: 9, calories: 208, unit: '100g' },
    { name: 'Spinach', protein: 2.9, iron: 2.7, calcium: 99, calories: 23, unit: '100g' },
    { name: 'Milk', protein: 3.4, iron: 0.0, calcium: 125, calories: 42, unit: '100ml' },
    { name: 'Egg', protein: 13, iron: 1.2, calcium: 50, calories: 155, unit: '100g' },
    { name: 'Broccoli', protein: 2.8, iron: 0.7, calcium: 47, calories: 34, unit: '100g' },
    { name: 'Lentils', protein: 9, iron: 3.3, calcium: 19, calories: 116, unit: '100g' },
    { name: 'Almonds', protein: 21, iron: 3.7, calcium: 264, calories: 579, unit: '100g' },
    { name: 'Apple', protein: 0.3, iron: 0.1, calcium: 6, calories: 52, unit: '100g' },
];

export const RDA = {
    protein: 60, // grams
    iron: 18,    // mg
    calcium: 1000, // mg
    calories: 2000 // kcal
};

export const RECOMMENDATIONS = {
    protein: ['Chicken Breast', 'Lentils', 'Almonds', 'Egg'],
    iron: ['Spinach', 'Lentils', 'Lentils'],
    calcium: ['Milk', 'Almonds', 'Spinach', 'Broccoli'],
    calories: ['Almonds', 'Salmon', 'Chicken Breast']
};
