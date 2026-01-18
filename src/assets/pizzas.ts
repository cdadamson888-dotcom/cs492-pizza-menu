
export type Pizza = {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrice: number;
  category: string;
};

export const PIZZAS: Pizza[] = [
  {
    id: "1",
    name: "Frankenstein's Feast",
    description: "Classic tomato sauce, fresh mozzarella, basil, and olive oil",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzY4MDQyNTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 10.99,
    category: "Classic",
  },
  {
    id: "2",
    name: "Werewolf's Revenge",
    description: "Loaded with pepperoni slices and mozzarella cheese",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXBwZXJvbmklMjBwaXp6YXxlbnwxfHx8fDE3Njc5ODc0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 12.99,
    category: "Classic",
  },
  {
    id: "3",
    name: "Swamp Thing Special",
    description: "Bell peppers, onions, mushrooms, olives, and tomatoes",
    image:
      "https://images.unsplash.com/photo-1617343251257-b5d709934ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFyaWFuJTIwcGl6emF8ZW58MXx8fHwxNzY4MDMxNjg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 11.99,
    category: "Vegetarian",
  },
  {
    id: "4",
    name: "Zombie BBQ Brain",
    description: "Grilled chicken, BBQ sauce, red onions, and cilantro",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYnElMjBjaGlja2VuJTIwcGl6emF8ZW58MXx8fHwxNzY4MDgzNzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 13.99,
    category: "Specialty",
  },
  {
    id: "5",
    name: "Tiki Monster Madness",
    description: "Ham, pineapple, and mozzarella cheese",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXdhaWlhbiUyMHBpenphfGVufDF8fHx8MTc2ODA5NTAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 12.99,
    category: "Specialty",
  },
  {
    id: "6",
    name: "Carnivore Creature",
    description: "Pepperoni, sausage, bacon, ham, and ground beef",
    image:
      "https://images.unsplash.com/photo-1705286324371-d6a6d9519dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWF0JTIwbG92ZXJzJTIwcGl6emF8ZW58MXx8fHwxNzY4MDk1MDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    basePrice: 14.99,
    category: "Specialty",
  },
];
