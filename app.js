// Cooking To-Do List Generator - Core JavaScript

// ==========================================
// 1. LOCAL DATASETS
// ==========================================

const recipes = [
  // BREAKFASTS
  {
    id: "bf-oatmeal",
    name: "Oatmeal with Fruits",
    type: "breakfast",
    dietary: "vegan",
    time: 15,
    description: "Healthy and filling oats cooked in almond milk, topped with banana slices and maple syrup.",
    ingredients: [
      { name: "Oats", amount: "50g", cost: 20, tags: ["grain", "gluten"] },
      { name: "Banana", amount: "1 pc", cost: 10, tags: ["fruit"] },
      { name: "Almond Milk", amount: "250ml", cost: 40, tags: ["nuts", "almond", "dairy-free"] },
      { name: "Maple Syrup", amount: "1 tbsp", cost: 15, tags: ["sweetener"] }
    ]
  },
  {
    id: "bf-besan-chilla",
    name: "Besan Chilla (Gram Flour Pancake)",
    type: "breakfast",
    dietary: "vegan",
    time: 15,
    description: "Savory pancake made with gram flour, onions, herbs, and spices.",
    ingredients: [
      { name: "Besan (Gram Flour)", amount: "100g", cost: 15, tags: ["legume"] },
      { name: "Onion & Chilies", amount: "50g", cost: 10, tags: ["vegetable"] },
      { name: "Vegetable Oil", amount: "10ml", cost: 5, tags: ["oil"] }
    ]
  },
  {
    id: "bf-poha",
    name: "Indori Poha",
    type: "breakfast",
    dietary: "veg",
    time: 20,
    description: "Light Indian breakfast made of flattened rice, tempered with peanuts, curry leaves, and spices.",
    ingredients: [
      { name: "Poha (Flattened Rice)", amount: "100g", cost: 15, tags: ["grain"] },
      { name: "Peanuts", amount: "30g", cost: 15, tags: ["peanut", "nuts"] },
      { name: "Onion & Lemon", amount: "50g", cost: 10, tags: ["vegetable"] },
      { name: "Vegetable Oil & Spices", amount: "10ml", cost: 10, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "bf-idli-sambar",
    name: "Idli Sambar",
    type: "breakfast",
    dietary: "veg",
    time: 25,
    description: "Steamed rice cakes served with a flavorful, vegetable-infused lentil chowder.",
    ingredients: [
      { name: "Idli Batter", amount: "200g", cost: 30, tags: ["fermented", "rice"] },
      { name: "Sambar Dal & Veggies", amount: "150g", cost: 35, tags: ["lentils", "vegetables"] },
      { name: "Spices & Oil", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "bf-masala-omelette",
    name: "Masala Omelette & Toast",
    type: "breakfast",
    dietary: "non-veg",
    time: 15,
    description: "Spicy eggs cooked with finely chopped onions, chilies, cilantro, served with buttered toast.",
    ingredients: [
      { name: "Eggs", amount: "2 pcs", cost: 20, tags: ["egg"] },
      { name: "Onion & Chilies", amount: "30g", cost: 10, tags: ["vegetable"] },
      { name: "Wheat Bread", amount: "2 slices", cost: 10, tags: ["wheat", "gluten", "bread"] },
      { name: "Butter", amount: "10g", cost: 10, tags: ["dairy", "butter"] }
    ]
  },
  {
    id: "bf-chicken-sausage",
    name: "Chicken Sausage & Scrambled Eggs",
    type: "breakfast",
    dietary: "non-veg",
    time: 20,
    description: "Pan-fried chicken sausages paired with creamy butter scrambled eggs and toast.",
    ingredients: [
      { name: "Chicken Sausage", amount: "150g", cost: 150, tags: ["meat", "chicken", "processed"], isExpensive: true },
      { name: "Eggs", amount: "2 pcs", cost: 20, tags: ["egg"] },
      { name: "Wheat Bread", amount: "2 slices", cost: 10, tags: ["wheat", "gluten", "bread"] },
      { name: "Butter", amount: "15g", cost: 15, tags: ["dairy", "butter"] }
    ]
  },

  // LUNCHES
  {
    id: "lh-moong-dal",
    name: "Moong Dal & Basmati Rice",
    type: "lunch",
    dietary: "vegan",
    time: 25,
    description: "Comforting yellow mung bean dal tempered with cumin, tomatoes, and garlic, served with hot rice.",
    ingredients: [
      { name: "Moong Dal", amount: "100g", cost: 20, tags: ["lentils"] },
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] },
      { name: "Tomato & Garlic", amount: "50g", cost: 15, tags: ["vegetable"] },
      { name: "Vegetable Oil & Spices", amount: "15ml", cost: 10, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "lh-chana-masala",
    name: "Chana Masala & Roti",
    type: "lunch",
    dietary: "vegan",
    time: 45,
    description: "Tangy chickpea curry cooked in an onion-tomato gravy, served with soft whole wheat rotis.",
    ingredients: [
      { name: "Chickpeas (Kabuli)", amount: "100g", cost: 30, tags: ["legume", "chana"] },
      { name: "Onion, Tomato & Spices", amount: "120g", cost: 25, tags: ["vegetable", "spices"] },
      { name: "Vegetable Oil", amount: "15ml", cost: 5, tags: ["oil"] },
      { name: "Wheat Flour", amount: "80g", cost: 10, tags: ["wheat", "gluten", "flour"] }
    ]
  },
  {
    id: "lh-veg-biryani",
    name: "Hyderabadi Veg Biryani",
    type: "lunch",
    dietary: "veg",
    time: 45,
    description: "Layered Basmati rice cooked with yogurt, spices, and mixed garden vegetables.",
    ingredients: [
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] },
      { name: "Mixed Vegetables", amount: "150g", cost: 40, tags: ["vegetable"] },
      { name: "Yogurt", amount: "50g", cost: 15, tags: ["dairy", "yogurt"] },
      { name: "Ghee", amount: "15ml", cost: 20, tags: ["dairy", "ghee"] },
      { name: "Biryani Masala & Mint", amount: "15g", cost: 15, tags: ["spices"] }
    ]
  },
  {
    id: "lh-paneer-butter",
    name: "Paneer Butter Masala & Naan",
    type: "lunch",
    dietary: "veg",
    time: 50,
    description: "Rich, creamy paneer cubes simmered in a mildly sweet tomato-cashew gravy, served with Naan.",
    ingredients: [
      { name: "Paneer", amount: "200g", cost: 180, tags: ["dairy", "cheese", "paneer"], isExpensive: true },
      { name: "Cream & Butter", amount: "30g", cost: 30, tags: ["dairy", "butter", "cream"] },
      { name: "Tomato & Cashew Paste", amount: "100g", cost: 40, tags: ["nuts", "cashews", "vegetable"] },
      { name: "Naan Bread", amount: "2 pcs", cost: 30, tags: ["wheat", "gluten", "bread"] }
    ]
  },
  {
    id: "lh-chicken-salad",
    name: "Quick Mustard Chicken Salad",
    type: "lunch",
    dietary: "non-veg",
    time: 20,
    description: "Warm shredded chicken breast tossed with fresh greens, cucumber, olive oil, and mustard mayonnaise.",
    ingredients: [
      { name: "Chicken Breast", amount: "200g", cost: 200, tags: ["meat", "chicken"], isExpensive: true },
      { name: "Mayonnaise", amount: "30g", cost: 15, tags: ["egg", "mayo"] },
      { name: "Salad Greens & Cucumber", amount: "100g", cost: 30, tags: ["vegetable"] },
      { name: "Olive Oil & Mustard", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "lh-butter-chicken",
    name: "Butter Chicken & Rice",
    type: "lunch",
    dietary: "non-veg",
    time: 55,
    description: "Succulent chicken cooked in a rich, buttery tomato gravy with cream, served with rice.",
    ingredients: [
      { name: "Chicken Breast", amount: "200g", cost: 200, tags: ["meat", "chicken"], isExpensive: true },
      { name: "Cream & Butter", amount: "40g", cost: 40, tags: ["dairy", "butter", "cream"] },
      { name: "Tomato Puree & Spices", amount: "150g", cost: 30, tags: ["vegetable", "spices"] },
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] }
    ]
  },

  // DINNERS
  {
    id: "dn-veg-pulao",
    name: "Vegetable Pulao",
    type: "dinner",
    dietary: "vegan",
    time: 25,
    description: "One-pot rice dish packed with carrots, peas, and green beans, lightly flavored with cardamom.",
    ingredients: [
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] },
      { name: "Mixed Vegetables", amount: "100g", cost: 35, tags: ["vegetable"] },
      { name: "Vegetable Oil & Whole Spices", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "dn-dal-tadka",
    name: "Dal Tadka & Jeera Rice",
    type: "dinner",
    dietary: "vegan",
    time: 35,
    description: "Creamy pigeon pea (Toor) dal topped with a smoky garlic-cumin tadka, served with cumin rice.",
    ingredients: [
      { name: "Toor Dal", amount: "100g", cost: 25, tags: ["lentils"] },
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] },
      { name: "Garlic, Onion & Cumin", amount: "50g", cost: 15, tags: ["vegetable", "cumin"] },
      { name: "Vegetable Oil & Spices", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "dn-kadai-paneer",
    name: "Kadai Paneer & Roti",
    type: "dinner",
    dietary: "veg",
    time: 45,
    description: "Cottage cheese cooked with bell peppers and fresh ground Kadai spices, served with whole wheat roti.",
    ingredients: [
      { name: "Paneer", amount: "200g", cost: 180, tags: ["dairy", "cheese", "paneer"], isExpensive: true },
      { name: "Capsicum & Onion", amount: "100g", cost: 25, tags: ["vegetable"] },
      { name: "Wheat Flour", amount: "80g", cost: 15, tags: ["wheat", "gluten", "flour"] },
      { name: "Vegetable Oil & Kadai Spices", amount: "20ml", cost: 20, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "dn-palak-paneer",
    name: "Palak Paneer & Roti",
    type: "dinner",
    dietary: "veg",
    time: 40,
    description: "Smooth spinach purée cooked with mild spices and paneer cubes, served with wheat rotis.",
    ingredients: [
      { name: "Paneer", amount: "200g", cost: 180, tags: ["dairy", "cheese", "paneer"], isExpensive: true },
      { name: "Fresh Spinach", amount: "150g", cost: 30, tags: ["vegetable", "spinach"] },
      { name: "Wheat Flour", amount: "80g", cost: 15, tags: ["wheat", "gluten", "flour"] },
      { name: "Cream & Butter", amount: "15g", cost: 15, tags: ["dairy", "butter", "cream"] },
      { name: "Spices & Oil", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "dn-egg-fried-rice",
    name: "Egg Fried Rice",
    type: "dinner",
    dietary: "non-veg",
    time: 20,
    description: "Stir-fried Basmati rice cooked with eggs, spring onions, light soy sauce, and sesame oil.",
    ingredients: [
      { name: "Eggs", amount: "2 pcs", cost: 20, tags: ["egg"] },
      { name: "Basmati Rice (Cooked)", amount: "150g", cost: 30, tags: ["grain", "rice"] },
      { name: "Veggies & Soy Sauce", amount: "80g", cost: 25, tags: ["vegetable", "soy"] },
      { name: "Vegetable Oil", amount: "15ml", cost: 10, tags: ["oil"] }
    ]
  },
  {
    id: "dn-fish-curry",
    name: "Goan Fish Curry & Rice",
    type: "dinner",
    dietary: "non-veg",
    time: 45,
    description: "Traditional Goan fish curry cooked in coconut milk with red chilies and tamarind, served with rice.",
    ingredients: [
      { name: "Fish Fillets", amount: "200g", cost: 220, tags: ["meat", "fish", "seafood"], isExpensive: true },
      { name: "Coconut Milk", amount: "150ml", cost: 40, tags: ["coconut", "dairy-free"] },
      { name: "Basmati Rice", amount: "100g", cost: 30, tags: ["grain", "rice"] },
      { name: "Onion, Tomato & Tamarind", amount: "100g", cost: 20, tags: ["vegetable"] },
      { name: "Spices & Oil", amount: "15ml", cost: 15, tags: ["oil", "spices"] }
    ]
  },
  {
    id: "dn-mutton-rogan",
    name: "Mutton Rogan Josh & Roti",
    type: "dinner",
    dietary: "non-veg",
    time: 90,
    description: "Slow-cooked aromatic lamb curry flavored with Kashmiri dry red chilies and yogurt, served with roti.",
    ingredients: [
      { name: "Mutton", amount: "250g", cost: 350, tags: ["meat", "mutton", "red-meat"], isExpensive: true },
      { name: "Yogurt", amount: "100g", cost: 25, tags: ["dairy", "yogurt"] },
      { name: "Wheat Flour", amount: "80g", cost: 15, tags: ["wheat", "gluten", "flour"] },
      { name: "Mustard Oil & Spices", amount: "30ml", cost: 30, tags: ["oil", "spices"] }
    ]
  }
];

// Substitution Map
const substitutionMap = {
  "paneer": {
    substitute: "Tofu",
    cost: 50,
    reason: "dairy allergen / expensive",
    notes: "Tofu is a protein-rich, budget-friendly, and dairy-free replacement."
  },
  "chicken breast": {
    substitute: "Soya Chunks",
    cost: 30,
    reason: "meat / expensive",
    notes: "Soya chunks are high in protein, 100% vegetarian, and very cheap."
  },
  "mutton": {
    substitute: "Mushrooms",
    cost: 45,
    reason: "meat / highly expensive",
    notes: "Mushrooms provide an earthy flavor and a chewy texture at a much lower cost."
  },
  "fish fillets": {
    substitute: "Chickpeas",
    cost: 35,
    reason: "fish allergen / expensive",
    notes: "Boiled chickpeas absorb curries beautifully and are allergen-free."
  },
  "chicken sausage": {
    substitute: "Potato Wedges",
    cost: 20,
    reason: "meat / expensive",
    notes: "Seasoned potato wedges add bulk to breakfast at a fraction of the cost."
  },
  "almond milk": {
    substitute: "Soy Milk",
    cost: 20,
    reason: "nut allergen",
    notes: "Soy milk is nut-free and provides excellent protein."
  },
  "eggs": {
    substitute: "Besan Batter (Tofu Scramble)",
    cost: 15,
    reason: "egg allergen",
    notes: "Chickpea flour or tofu scrambles duplicate egg texture well."
  },
  "butter": {
    substitute: "Vegetable Oil",
    cost: 5,
    reason: "dairy allergen",
    notes: "Vegetable oil is cheap and dairy-free."
  },
  "cream & butter": {
    substitute: "Coconut Cream & Oil",
    cost: 25,
    reason: "dairy allergen",
    notes: "Coconut cream adds rich creaminess without dairy milk protein."
  },
  "ghee": {
    substitute: "Refined Oil",
    cost: 10,
    reason: "dairy allergen / expensive",
    notes: "Refined oil matches the frying behavior of ghee."
  },
  "yogurt": {
    substitute: "Lemon Juice & Water",
    cost: 10,
    reason: "dairy allergen",
    notes: "Provides the necessary acidity and tang without dairy."
  },
  "wheat bread": {
    substitute: "Gluten-Free Bread",
    cost: 25,
    reason: "gluten allergen",
    notes: "Gluten-free bread is safe for gluten sensitivity."
  },
  "naan bread": {
    substitute: "Gluten-Free Tortilla",
    cost: 20,
    reason: "gluten allergen",
    notes: "Gluten-free wraps or rice-flour flatbreads."
  },
  "wheat flour": {
    substitute: "Rice Flour",
    cost: 20,
    reason: "gluten allergen",
    notes: "Rice flour is naturally gluten-free and makes excellent thin rotis."
  },
  "peanuts": {
    substitute: "Roasted Chickpeas",
    cost: 10,
    reason: "peanut allergen",
    notes: "Roasted chickpeas provide a nut-free crunch."
  }
};

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================

let activePlan = {
  breakfast: null,
  lunch: null,
  dinner: null
};

// Tracks which items have user-selected budget substitutions applied
let appliedSubstitutions = new Set(); 

// Tracks auto-applied substitutions due to allergies
let allergySubstitutions = {};

// Current input values
let currentInputs = {
  budget: 500,
  dietary: "veg",
  allergyText: "",
  timeAvailable: "30-60"
};

// ==========================================
// 3. CORE LOGIC FUNCTIONS
// ==========================================

// Parse allergies entered in free text
function parseAllergies(text) {
  if (!text) return [];
  return text.toLowerCase()
    .split(/[,;]+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

// Check if an ingredient matches any allergen
function isAllergenic(ingredient, allergenList) {
  if (allergenList.length === 0) return false;
  
  const ingName = ingredient.name.toLowerCase();
  const tags = ingredient.tags ? ingredient.tags.map(t => t.toLowerCase()) : [];

  return allergenList.some(allergen => {
    // Exact match, substring match in name, or match in tags
    return ingName.includes(allergen) || tags.some(tag => tag.includes(allergen));
  });
}

// Filter function for recipes
function getEligibleRecipes(type, dietary, maxTime, allergenList) {
  return recipes.filter(r => {
    // 1. Filter by meal type
    if (r.type !== type) return false;

    // 2. Filter by dietary preference
    // Vegan -> only Vegan
    // Veg -> Veg or Vegan
    // Non-veg -> any
    if (dietary === "vegan" && r.dietary !== "vegan") return false;
    if (dietary === "veg" && r.dietary !== "veg" && r.dietary !== "vegan") return false;

    // 3. Filter by prep time (maxTime is either 30, 60, or Infinity)
    if (r.time > maxTime) return false;

    return true;
  });
}

// Select meals and handle allergy checks
function generateMealPlan(dietary, allergyText, timeAvailable) {
  const allergenList = parseAllergies(allergyText);
  
  // Map time category to minutes upper bound
  let maxTime = Infinity;
  if (timeAvailable === "under 30") maxTime = 30;
  if (timeAvailable === "30-60") maxTime = 60;
  // "60+" keeps maxTime as Infinity

  const mealTypes = ["breakfast", "lunch", "dinner"];
  const selectedPlan = {};
  allergySubstitutions = {}; // Reset

  for (const type of mealTypes) {
    const eligible = getEligibleRecipes(type, dietary, maxTime, allergenList);
    
    if (eligible.length === 0) {
      // Fallback: If absolutely no recipes match the strict criteria, 
      // let's grab one that matches dietary and time but ignore the allergy (we will substitute it later)
      const fallbackEligible = recipes.filter(r => {
        if (r.type !== type) return false;
        if (dietary === "vegan" && r.dietary !== "vegan") return false;
        if (dietary === "veg" && r.dietary !== "veg" && r.dietary !== "vegan") return false;
        if (timeAvailable === "under 30" && r.time > 30) return false;
        if (timeAvailable === "30-60" && r.time > 60) return false;
        return true;
      });

      if (fallbackEligible.length > 0) {
        selectedPlan[type] = fallbackEligible[0]; // Take the first matching recipe
      } else {
        // Absolute fallback: relax time restriction as well
        const absoluteFallback = recipes.filter(r => {
          if (r.type !== type) return false;
          if (dietary === "vegan" && r.dietary !== "vegan") return false;
          if (dietary === "veg" && r.dietary !== "veg" && r.dietary !== "vegan") return false;
          return true;
        });
        selectedPlan[type] = absoluteFallback[0] || null;
      }
    } else {
      // Filter out meals that have allergens if we have allergen-free options
      const allergenFree = eligible.filter(r => {
        return !r.ingredients.some(ing => isAllergenic(ing, allergenList));
      });

      if (allergenFree.length > 0) {
        // Pick the first allergen free option
        selectedPlan[type] = allergenFree[0];
      } else {
        // No allergen-free option exists for this combination. 
        // We pick the first eligible one and flag the ingredients for substitution.
        selectedPlan[type] = eligible[0];
      }
    }
  }

  // Set the global active plan
  activePlan = selectedPlan;

  // Process auto allergy substitutions
  if (allergenList.length > 0) {
    for (const type of mealTypes) {
      const meal = activePlan[type];
      if (!meal) continue;

      meal.ingredients.forEach(ing => {
        if (isAllergenic(ing, allergenList)) {
          const key = ing.name.toLowerCase();
          const subItem = substitutionMap[key] || findGenericSubstitution(key);
          if (subItem) {
            allergySubstitutions[ing.name] = {
              substitute: subItem.substitute,
              cost: subItem.cost,
              reason: `Allergy to ${ing.name} (matches: "${allergyText}")`,
              notes: subItem.notes
            };
          } else {
            // Fallback substitute if not in map
            allergySubstitutions[ing.name] = {
              substitute: `${ing.name} (Allergen-free alternative)`,
              cost: Math.round(ing.cost * 0.8), // guess a cost
              reason: `Allergy to ${ing.name}`,
              notes: "Please purchase a certified allergen-free variant."
            };
          }
        }
      });
    }
  }
}

// Helper to search substitution map case-insensitively
function findGenericSubstitution(ingName) {
  const lowerName = ingName.toLowerCase();
  for (const key in substitutionMap) {
    if (lowerName.includes(key) || key.includes(lowerName)) {
      return substitutionMap[key];
    }
  }
  return null;
}

// Compute the consolidated grocery list
function getConsolidatedGroceryList() {
  const consolidated = {};

  const mealTypes = ["breakfast", "lunch", "dinner"];
  for (const type of mealTypes) {
    const meal = activePlan[type];
    if (!meal) continue;

    meal.ingredients.forEach(ing => {
      let finalName = ing.name;
      let finalCost = ing.cost;
      let isSubbed = false;
      let subReason = "";

      // 1. Check if auto allergen substitution is active
      if (allergySubstitutions[ing.name]) {
        const sub = allergySubstitutions[ing.name];
        finalName = sub.substitute;
        finalCost = sub.cost;
        isSubbed = true;
        subReason = "Allergy restriction";
      } 
      // 2. Check if user applied a manual budget substitution
      else if (appliedSubstitutions.has(ing.name)) {
        const sub = substitutionMap[ing.name.toLowerCase()] || findGenericSubstitution(ing.name);
        if (sub) {
          finalName = sub.substitute;
          finalCost = sub.cost;
          isSubbed = true;
          subReason = "Budget saving";
        }
      }

      if (consolidated[finalName]) {
        consolidated[finalName].cost += finalCost;
        // Grouping amounts can be tricky. Let's just stack them (e.g. "50g + 100g" or keep first)
        if (!consolidated[finalName].meals.includes(meal.name)) {
          consolidated[finalName].meals.push(meal.name);
        }
      } else {
        consolidated[finalName] = {
          name: finalName,
          originalName: ing.name,
          cost: finalCost,
          amount: ing.amount,
          isSubbed: isSubbed,
          subReason: subReason,
          meals: [meal.name],
          isExpensive: ing.isExpensive || false
        };
      }
    });
  }

  return Object.values(consolidated);
}

// Calculate feasibility metrics and find saving opportunities
function getFeasibilityMetrics(groceryList, budget) {
  const totalCost = groceryList.reduce((sum, item) => sum + item.cost, 0);
  const isFeasible = totalCost <= budget;
  const gap = totalCost - budget;

  // Find all components in chosen meals that are expensive or have substitution alternatives
  // and are NOT already substituted.
  const savingOpportunities = [];

  const mealTypes = ["breakfast", "lunch", "dinner"];
  for (const type of mealTypes) {
    const meal = activePlan[type];
    if (!meal) continue;

    meal.ingredients.forEach(ing => {
      const key = ing.name.toLowerCase();
      // Only suggest if not already allergy-substituted and not already checked
      if (!allergySubstitutions[ing.name] && !appliedSubstitutions.has(ing.name)) {
        const sub = substitutionMap[key] || findGenericSubstitution(key);
        // Only suggest if the substitute is actually cheaper or it's marked as expensive
        if (sub && sub.cost < ing.cost) {
          const savings = ing.cost - sub.cost;
          savingOpportunities.push({
            originalName: ing.name,
            originalCost: ing.cost,
            substituteName: sub.substitute,
            substituteCost: sub.cost,
            savings: savings,
            reason: sub.reason,
            notes: sub.notes,
            mealName: meal.name
          });
        }
      }
    });
  }

  // Sort opportunities by highest savings first
  savingOpportunities.sort((a, b) => b.savings - a.savings);

  return {
    totalCost,
    isFeasible,
    gap,
    savingOpportunities
  };
}

// ==========================================
// 4. UI INTERACTION & RENDERING
// ==========================================

function updateUI() {
  const groceryList = getConsolidatedGroceryList();
  const metrics = getFeasibilityMetrics(groceryList, currentInputs.budget);

  renderMealPlan();
  renderGroceryList(groceryList);
  renderFeasibility(metrics);
}

function renderMealPlan() {
  const container = document.getElementById("meal-plan-container");
  container.innerHTML = "";

  const mealTypes = ["breakfast", "lunch", "dinner"];
  
  mealTypes.forEach(type => {
    const meal = activePlan[type];
    if (!meal) {
      container.innerHTML += `
        <div class="meal-card empty-card">
          <div class="meal-header">
            <span class="meal-type-label capitalize">${type}</span>
          </div>
          <div class="meal-body">
            <p>No meal found for this combination of inputs.</p>
          </div>
        </div>
      `;
      return;
    }

    // Identify if any ingredient was substituted
    let hasSubstitutions = false;
    const ingredientListHTML = meal.ingredients.map(ing => {
      let display = ing.name;
      let subClass = "";
      let subBadge = "";

      if (allergySubstitutions[ing.name]) {
        const sub = allergySubstitutions[ing.name];
        display = `<s>${ing.name}</s> → <strong class="text-subbed">${sub.substitute}</strong>`;
        subClass = "ingredient-subbed allergen-subbed";
        subBadge = `<span class="badge badge-allergy-sub" title="${sub.reason}">Allergy Swap</span>`;
        hasSubstitutions = true;
      } else if (appliedSubstitutions.has(ing.name)) {
        const sub = substitutionMap[ing.name.toLowerCase()] || findGenericSubstitution(ing.name);
        if (sub) {
          display = `<s>${ing.name}</s> → <strong class="text-subbed">${sub.substitute}</strong>`;
          subClass = "ingredient-subbed budget-subbed";
          subBadge = `<span class="badge badge-budget-sub">₹ Swap Applied</span>`;
          hasSubstitutions = true;
        }
      } else if (ing.isExpensive) {
        subClass = "ingredient-expensive";
        subBadge = `<span class="badge badge-expensive">Premium</span>`;
      }

      return `
        <li class="${subClass} flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
          <span class="ingredient-name text-gray-700">${display} <span class="text-xs text-gray-400">(${ing.amount})</span></span>
          <div class="flex items-center gap-2">
            ${subBadge}
            <span class="ingredient-cost font-semibold text-gray-900">₹${allergySubstitutions[ing.name]?.cost || (appliedSubstitutions.has(ing.name) ? findGenericSubstitution(ing.name).cost : ing.cost)}</span>
          </div>
        </li>
      `;
    }).join("");

    const dietaryBadge = `<span class="badge badge-diet dietary-${meal.dietary}">${meal.dietary.toUpperCase()}</span>`;
    const timeBadge = `<span class="badge badge-time"><i class="far fa-clock"></i> ${meal.time} mins</span>`;

    container.innerHTML += `
      <div class="meal-card card animate-fade-in">
        <div class="meal-header flex justify-between items-start mb-3">
          <div>
            <span class="meal-type-label capitalize text-xs font-bold tracking-wider text-secondary uppercase">${type}</span>
            <h3 class="meal-title text-lg font-bold mt-1 text-gray-800">${meal.name}</h3>
          </div>
          <div class="flex flex-col items-end gap-1">
            ${dietaryBadge}
            ${timeBadge}
          </div>
        </div>
        <p class="meal-description text-gray-600 text-sm mb-4 italic">${meal.description}</p>
        <div class="meal-ingredients">
          <h4 class="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 border-b pb-1">Ingredients & Costs</h4>
          <ul class="text-sm">
            ${ingredientListHTML}
          </ul>
        </div>
        ${hasSubstitutions ? `
          <div class="sub-alert text-xs text-amber-800 bg-amber-50 border-l-2 border-amber-500 p-2 mt-3 rounded">
            <i class="fas fa-info-circle"></i> Some ingredients were substituted to comply with constraints.
          </div>
        ` : ''}
      </div>
    `;
  });
}

function renderGroceryList(groceryList) {
  const tbody = document.getElementById("grocery-table-body");
  tbody.innerHTML = "";

  if (groceryList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="text-center text-gray-500 py-4">No ingredients required.</td></tr>`;
    return;
  }

  groceryList.forEach(item => {
    let trClass = "";
    let costText = `₹${item.cost}`;
    let nameText = item.name;
    let badge = "";

    if (item.isSubbed) {
      trClass = "table-subbed bg-emerald-50/30";
      badge = `<span class="badge badge-sub-inline bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 rounded-full" title="${item.subReason}">${item.subReason}</span>`;
      nameText = `<span class="font-semibold text-primary">${item.name}</span> <span class="text-[11px] text-gray-400 font-normal">(replaced ${item.originalName})</span>`;
    } else if (item.isExpensive) {
      trClass = "table-expensive bg-amber-50/20";
      badge = `<span class="badge badge-expensive-inline bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full" title="Expensive item">Premium</span>`;
    }

    tbody.innerHTML += `
      <tr class="${trClass} border-b border-gray-100 hover:bg-gray-50/50 transition">
        <td class="px-4 py-3 text-gray-800 font-medium">
          <div class="flex items-center gap-2">
            ${nameText}
            ${badge}
          </div>
        </td>
        <td class="px-4 py-3 text-gray-500 text-sm font-semibold">${item.amount}</td>
        <td class="px-4 py-3 text-gray-500 text-xs truncate max-w-xs" title="${item.meals.join(", ")}">${item.meals.join(", ")}</td>
        <td class="px-4 py-3 text-right font-bold text-gray-800">${costText}</td>
      </tr>
    `;
  });
}

function renderFeasibility(metrics) {
  const container = document.getElementById("feasibility-container");
  container.innerHTML = "";

  const percentage = Math.min(100, Math.round((metrics.totalCost / currentInputs.budget) * 100));
  let progressColorClass = "bg-primary";
  let statusBadge = "";
  let statusDescription = "";

  if (metrics.isFeasible) {
    progressColorClass = "bg-emerald-500";
    statusBadge = `<span class="status-badge feasible bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5"><i class="fas fa-check-circle"></i> Feasible</span>`;
    statusDescription = `<p class="text-sm text-gray-600 mt-2">Your grocery list totals <strong>₹${metrics.totalCost}</strong>, which is within your budget of <strong>₹${currentInputs.budget}</strong>!</p>`;
  } else {
    progressColorClass = "bg-rose-500";
    statusBadge = `<span class="status-badge over-budget bg-rose-100 text-rose-800 border border-rose-200 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5"><i class="fas fa-exclamation-triangle"></i> Over Budget</span>`;
    statusDescription = `
      <p class="text-sm text-gray-600 mt-2">
        Your grocery list totals <strong>₹${metrics.totalCost}</strong>, exceeding your budget of <strong>₹${currentInputs.budget}</strong> by <strong class="text-rose-600">₹${metrics.gap}</strong>.
      </p>
    `;
  }

  // Create Opportunity suggestions
  let opsHTML = "";
  if (metrics.savingOpportunities.length > 0) {
    opsHTML = `
      <div class="mt-6 border-t border-gray-200 pt-4">
        <h4 class="text-sm font-bold text-gray-700 mb-3 flex items-center gap-1.5"><i class="fas fa-lightbulb text-amber-500"></i> Suggested Swaps to Close the Gap</h4>
        <div class="space-y-3">
    `;

    metrics.savingOpportunities.forEach((op, index) => {
      const isChecked = appliedSubstitutions.has(op.originalName) ? "checked" : "";
      opsHTML += `
        <div class="swap-card bg-gray-50 border border-gray-200 p-3 rounded-xl flex items-start gap-3 hover:border-primary-light/50 transition">
          <div class="mt-1">
            <input type="checkbox" id="swap-${index}" class="swap-checkbox h-4.5 w-4.5 rounded border-gray-300 text-primary focus:ring-primary" 
                   data-ingredient="${op.originalName}" ${isChecked}>
          </div>
          <div class="flex-grow">
            <label for="swap-${index}" class="block text-sm font-semibold text-gray-800 cursor-pointer">
              Swap <span class="text-rose-600 font-bold">${op.originalName}</span> with <span class="text-primary font-bold">${op.substituteName}</span>
            </label>
            <p class="text-xs text-gray-500 mt-0.5">${op.notes}</p>
            <div class="flex gap-2 items-center mt-2">
              <span class="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">Saves ₹${op.savings}</span>
              <span class="text-[10px] text-gray-400">Meal: ${op.mealName}</span>
            </div>
          </div>
          <div class="text-right flex flex-col justify-center min-w-[50px]">
            <span class="text-xs block text-gray-400 line-through">₹${op.originalCost}</span>
            <span class="text-sm font-extrabold text-primary">₹${op.substituteCost}</span>
          </div>
        </div>
      `;
    });

    opsHTML += `
        </div>
      </div>
    `;
  } else if (!metrics.isFeasible) {
    opsHTML = `
      <div class="mt-4 p-3 bg-rose-50 text-rose-800 border-l-4 border-rose-500 rounded-xl text-sm">
        <i class="fas fa-info-circle"></i> We have no further budget substitutions available in our database to recommend. Try increasing your budget or selecting simpler meals.
      </div>
    `;
  }

  container.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <h3 class="text-base font-bold text-gray-800">Budget Analysis</h3>
      ${statusBadge}
    </div>
    
    ${statusDescription}

    <div class="w-full bg-gray-200 rounded-full h-3 mt-4 overflow-hidden relative">
      <div class="h-full rounded-full transition-all duration-500 ease-out ${progressColorClass}" style="width: ${percentage}%"></div>
    </div>
    
    <div class="flex justify-between text-xs text-gray-500 mt-1.5 font-semibold">
      <span>Total Cost: ₹${metrics.totalCost}</span>
      <span>Budget: ₹${currentInputs.budget} (${percentage}%)</span>
    </div>

    ${opsHTML}
  `;

  // Attach event listeners to checkboxes
  document.querySelectorAll(".swap-checkbox").forEach(chk => {
    chk.addEventListener("change", (e) => {
      const ingName = e.target.getAttribute("data-ingredient");
      if (e.target.checked) {
        appliedSubstitutions.add(ingName);
      } else {
        appliedSubstitutions.delete(ingName);
      }
      updateUI();
    });
  });
}

// ==========================================
// 5. INITIALIZATION & SETUP
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("generator-form");
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Read values
    currentInputs.budget = parseFloat(document.getElementById("input-budget").value) || 0;
    currentInputs.dietary = document.getElementById("input-dietary").value;
    currentInputs.allergyText = document.getElementById("input-allergies").value;
    
    // Read selected cooking time category
    const timeRadio = document.querySelector('input[name="timeAvailable"]:checked');
    currentInputs.timeAvailable = timeRadio ? timeRadio.value : "30-60";

    // Clear manual substitutions upon new generation
    appliedSubstitutions.clear();

    // Core execution
    generateMealPlan(currentInputs.dietary, currentInputs.allergyText, currentInputs.timeAvailable);
    updateUI();

    // Scroll to results section on mobile
    const resultsPanel = document.getElementById("results-panel");
    if (resultsPanel) {
      resultsPanel.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Initial plan generation with default values
  generateMealPlan(currentInputs.dietary, currentInputs.allergyText, currentInputs.timeAvailable);
  updateUI();
});
